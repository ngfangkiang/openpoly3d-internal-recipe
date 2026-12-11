// Asset: two_handed_executioner_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed chunky executioner greataxe with bearded crescent blade, modular counter-head, and forge-ember core.

export const meta = {
    id: 'two_handed_executioner_axe',
    name: 'Two-Handed Executioner Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'greataxe', 'executioner', 'two_handed', 'medieval', 'fantasy', 'dwarf_veteran', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        backSpikeStyle: { type: 'select', group: 'structure', default: 'war_beak', options: ['war_beak', 'hammer_fluke', 'double_crescent'] },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Executioner', values: { rarity: 'epic', accentColor: '', headWidth: 0.34, backSpikeStyle: 'war_beak', hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Warden Cleaver', values: { rarity: 'rare', accentColor: '', headWidth: 0.26, backSpikeStyle: 'hammer_fluke', hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Beheader', values: { rarity: 'legendary', accentColor: '', headWidth: 0.44, backSpikeStyle: 'double_crescent', hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Forged Reaper', values: { rarity: 'epic', accentColor: '#FF6B00', headWidth: 0.38, backSpikeStyle: 'war_beak', hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Siege Warhammer-Axe', values: { rarity: 'legendary', accentColor: '#FF9E2C', headWidth: 0.30, backSpikeStyle: 'hammer_fluke', hasPommelTassel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heavy_executioner_knight', 'spiked_iron_tower_shield', 'dwarven_forge_warhammer', 'executioner_chopping_block'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeDiamondBlade, makeLatheProfile, makeRoundedBox,
        makeRecessedPanel, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headWidth = clamp(options.headWidth, 0.26, 0.44, 0.34);
    const backSpikeStyle = pick(options.backSpikeStyle, ['war_beak', 'hammer_fluke', 'double_crescent'], 'war_beak');
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, headWidth, backSpikeStyle, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { edge: '#C4D0DC', iron: '#434B56', brass: '#8E99A8', wood: '#7A5230', grip: '#4A3222', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { edge: '#CFD9E4', iron: '#3A414A', brass: '#C89646', wood: '#6E4726', grip: '#4B2E1E', tassel: '#C93B4B', glow: '#FF6B00' },
        legendary: { edge: '#E2E9F0', iron: '#30353E', brass: '#D4A24C', wood: '#5E3A1E', grip: '#5A3A22', tassel: '#9E2A3B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.48 * S,
        rGrip: 0.026 * S,
        rShaft: 0.029 * S,
        upperShaftLen: 0.42 * S,
        headW: headWidth * S,
        bladeH: (0.34 + (headWidth - 0.26) * 0.55) * S,
        headThickX: 0.088 * S,
        bladeThickX: 0.056 * S,
        socketH: 0.22 * S,
        topSpikeH: 0.20 * S,
        rRivet: 0.011 * S
    });

    const matEdge = makeMat('mat_axe_edge', 'metal_hardware', { color: pal.edge, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matIron = makeMat('mat_axe_iron', 'primary_surface', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset });
    const matBrass = makeMat('mat_axe_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_axe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_edge) matByName.mat_axe_edge.color.set(p.edge);
        if (matByName.mat_axe_iron) matByName.mat_axe_iron.color.set(p.iron);
        if (matByName.mat_axe_brass) matByName.mat_axe_brass.color.set(p.brass);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_grip) matByName.mat_axe_grip.color.set(p.grip);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_gem) {
            matByName.mat_axe_gem.color.set(g);
            setDayEmissive(matByName.mat_axe_gem, g, 0.28);
            setNightEmissive(matByName.mat_axe_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const divRingGeo = new THREE.TorusGeometry(L.rGrip * 1.16, 0.0085 * S, 8, 16);
    const divRing = makeMesh('axe_grip_divider_ring', divRingGeo, matBrass);
    divRing.rotation.x = Math.PI * 0.5;
    divRing.position.set(0, -0.095 * S, 0);
    animGroup.add(divRing);
    divRingGeo.dispose();

    const shaftBotY = gripRes.topY - 0.03 * S;
    const shaftTopY = gripRes.topY + L.upperShaftLen;
    const shaftGeo = makeLatheProfile([
        [0, shaftBotY],
        [L.rShaft * 0.92, shaftBotY],
        [L.rShaft * 1.02, shaftBotY + L.upperShaftLen * 0.28],
        [L.rShaft * 0.96, shaftBotY + L.upperShaftLen * 0.62],
        [L.rShaft * 1.12, shaftTopY],
        [0, shaftTopY]
    ], 14);
    const upperShaft = markNamedPart(makeMesh('axe_upper_haft', shaftGeo, matWood));
    animGroup.add(upperShaft);
    shaftGeo.dispose();

    const bolsterGeo = makeLatheProfile([
        [0, gripRes.topY - 0.015 * S],
        [L.rShaft * 1.38, gripRes.topY - 0.015 * S],
        [L.rShaft * 1.44, gripRes.topY + 0.012 * S],
        [L.rShaft * 1.24, gripRes.topY + 0.042 * S],
        [0, gripRes.topY + 0.042 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('axe_shaft_bolster', bolsterGeo, matBrass)));
    bolsterGeo.dispose();

    const midBandY = gripRes.topY + L.upperShaftLen * 0.48;
    const midBandGeo = makeLatheProfile([
        [0, midBandY - 0.022 * S],
        [L.rShaft * 1.28, midBandY - 0.022 * S],
        [L.rShaft * 1.34, midBandY],
        [L.rShaft * 1.28, midBandY + 0.022 * S],
        [0, midBandY + 0.022 * S]
    ], 12);
    animGroup.add(makeMesh('axe_shaft_mid_band', midBandGeo, matIron));
    midBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const langetH = L.upperShaftLen * 0.66;
    const langetY = shaftTopY - langetH * 0.52;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaft * 1.08, langetH, 0.018 * S, 0.005 * S, 2, 2.4), 0.12);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const langet = makeMesh(`axe_langet_${tag}`, langetGeo, matIron);
        langet.position.set(0, langetY, sz * (L.rShaft * 0.92));
        animGroup.add(langet);
        for (let i = 0; i < 3; i++) {
            const ry = langetY - langetH * 0.34 + i * (langetH * 0.34);
            const riv = makeMesh(`axe_langet_rivet_${tag}_${i}`, rivetGeo, matBrass);
            riv.position.set(0, ry, sz * (L.rShaft * 0.92 + 0.009 * S));
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    const headY = shaftTopY + 0.018 * S;
    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX, L.socketH, 0.116 * S, 0.014 * S, 2, 2.45), 0.14);
    const headSocket = markNamedPart(makeMesh('axe_head_socket', socketGeo, matIron));
    headSocket.position.set(0, headY, 0);
    animGroup.add(headSocket);
    socketGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX + 0.016 * S, 0.028 * S, 0.132 * S, 0.008 * S, 2, 2.4), 0.14);
    for (const sy of [-1, 1]) {
        const rim = makeMesh(`axe_socket_rim_${sy > 0 ? 'top' : 'bot'}`, rimGeo, matBrass);
        rim.position.set(0, headY + sy * (L.socketH * 0.44), 0);
        animGroup.add(rim);
    }
    rimGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.socketH * 0.62, 0.088 * S, 0.007 * S, 2, 2.4), 0.12);
    let bossLeft = null;
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const boss = makeMesh(`axe_cheek_boss_${side}`, bossGeo, matIron);
        boss.position.set(sx * (L.headThickX * 0.5 + 0.005 * S), headY, 0);
        animGroup.add(boss);
        if (sx > 0) bossLeft = boss;
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`axe_boss_rivet_${side}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.headThickX * 0.5 + 0.013 * S), headY + sy * (L.socketH * 0.22), 0.028 * S);
            animGroup.add(riv);
        }
    }
    bossGeo.dispose();

    const crestMat = makeCanvasDecal('mat_axe_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.15);
        ctx2d.lineTo(w * 0.78, h * 0.44);
        ctx2d.lineTo(w * 0.62, h * 0.85);
        ctx2d.lineTo(w * 0.38, h * 0.85);
        ctx2d.lineTo(w * 0.22, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32 });
    if (bossLeft) {
        mountSurfaceDecal('axe_cheek_sigil', bossLeft, crestMat, [0.068 * S, 0.095 * S], {
            face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const hw = L.headW;
    const bh = L.bladeH;
    const bladeBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, bh * 0.26],
        [hw * 0.42, bh * 0.34],
        [hw * 0.74, bh * 0.48],
        [hw * 0.86, bh * 0.38],
        [hw * 0.90, bh * 0.04],
        [hw * 0.84, -bh * 0.34],
        [hw * 0.68, -bh * 0.56],
        [hw * 0.44, -bh * 0.46],
        [hw * 0.32, -bh * 0.22],
        [0.018 * S, -bh * 0.22]
    ], L.bladeThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.16);
    const bladeBody = markNamedPart(makeMesh('axe_blade_body', bladeBodyGeo, matIron));
    bladeBody.position.set(0, headY, 0);
    animGroup.add(bladeBody);
    bladeBodyGeo.dispose();

    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [hw * 0.64, bh * 0.44],
        [hw * 0.86, bh * 0.50],
        [hw * 1.00, bh * 0.22],
        [hw * 1.03, -bh * 0.08],
        [hw * 0.95, -bh * 0.40],
        [hw * 0.76, -bh * 0.60],
        [hw * 0.60, -bh * 0.52],
        [hw * 0.76, -bh * 0.26],
        [hw * 0.80, bh * 0.06],
        [hw * 0.72, bh * 0.32]
    ], L.bladeThickX * 0.52, 0.009 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.18);
    const cuttingEdge = markNamedPart(makeMesh('axe_cutting_edge', edgeGeo, matEdge));
    cuttingEdge.position.set(0, headY, 0);
    animGroup.add(cuttingEdge);
    edgeGeo.dispose();

    const runeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, bh * 0.18, hw * 0.20, 0.003 * S, 2, 2.3), 0.10);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const fullerGeo = makeRecessedPanel(0.016 * S, bh * 0.32, hw * 0.36, 0.011 * S, 0.007 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const fuller = makeMesh(`axe_blade_fuller_${side}`, fullerGeo, matBrass);
        fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.002 * S), headY - bh * 0.03, hw * 0.44);
        animGroup.add(fuller);
        fullerGeo.dispose();

        if (roleProfile.enableEnergyCore) {
            const runeBar = makeMesh(`axe_blade_rune_${side}`, runeBarGeo, matGem, false);
            runeBar.position.set(sx * (L.bladeThickX * 0.5 + 0.006 * S), headY - bh * 0.03, hw * 0.44);
            animGroup.add(runeBar);
        }
    }
    runeBarGeo.dispose();

    if (backSpikeStyle === 'war_beak') {
        const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.018 * S, bh * 0.20],
            [-hw * 0.28, bh * 0.18],
            [-hw * 0.58, bh * 0.04],
            [-hw * 0.64, -bh * 0.14],
            [-hw * 0.34, -bh * 0.04],
            [-0.018 * S, -bh * 0.16]
        ], L.bladeThickX * 0.82, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
        const beak = markNamedPart(makeMesh('axe_back_war_beak', beakGeo, matEdge));
        beak.position.set(0, headY, 0);
        animGroup.add(beak);
        beakGeo.dispose();

        const beakCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.78, bh * 0.30, 0.042 * S, 0.008 * S, 2, 2.4), 0.12);
        const beakCollar = makeMesh('axe_beak_collar', beakCollarGeo, matBrass);
        beakCollar.position.set(0, headY + 0.01 * S, -0.068 * S);
        animGroup.add(beakCollar);
        beakCollarGeo.dispose();
    } else if (backSpikeStyle === 'hammer_fluke') {
        const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.92, 0.088 * S, 0.085 * S, 0.010 * S, 2, 2.4), 0.12);
        const neck = makeMesh('axe_hammer_neck', neckGeo, matIron);
        neck.position.set(0, headY, -0.078 * S);
        animGroup.add(neck);
        neckGeo.dispose();

        const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.12, 0.132 * S, 0.068 * S, 0.012 * S, 2, 2.4), 0.15);
        const poll = markNamedPart(makeMesh('axe_hammer_poll', pollGeo, matBrass));
        poll.position.set(0, headY, -0.138 * S);
        animGroup.add(poll);
        pollGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.022 * S, 0.006 * S, 2, 2.3), 0.14);
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const stud = makeMesh(`axe_hammer_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matEdge);
                stud.position.set(sx * 0.024 * S, headY + sy * 0.030 * S, -0.174 * S);
                animGroup.add(stud);
            }
        }
        studGeo.dispose();
    } else {
        const backBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.018 * S, bh * 0.22],
            [-hw * 0.44, bh * 0.34],
            [-hw * 0.72, bh * 0.30],
            [-hw * 0.78, 0],
            [-hw * 0.70, -bh * 0.32],
            [-hw * 0.42, -bh * 0.36],
            [-0.018 * S, -bh * 0.20]
        ], L.bladeThickX * 0.90, 0.010 * S, { axis: 'x', cornerRadius: 0.013 * S, bevelSegments: 2 }), 0.16);
        const backBlade = markNamedPart(makeMesh('axe_back_crescent_body', backBladeGeo, matIron));
        backBlade.position.set(0, headY, 0);
        animGroup.add(backBlade);
        backBladeGeo.dispose();

        const backEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-hw * 0.56, bh * 0.34],
            [-hw * 0.78, bh * 0.36],
            [-hw * 0.89, bh * 0.08],
            [-hw * 0.86, -bh * 0.22],
            [-hw * 0.72, -bh * 0.40],
            [-hw * 0.56, -bh * 0.34],
            [-hw * 0.68, -bh * 0.12],
            [-hw * 0.70, bh * 0.12]
        ], L.bladeThickX * 0.48, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.18);
        const backEdge = markNamedPart(makeMesh('axe_back_crescent_edge', backEdgeGeo, matEdge));
        backEdge.position.set(0, headY, 0);
        animGroup.add(backEdge);
        backEdgeGeo.dispose();
    }

    const topSpikeBaseY = headY + L.socketH * 0.44;
    const spikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.topSpikeH, 0.068 * S, 0.056 * S, 0.036 * S, 0.42), 0.16);
    const topSpike = markNamedPart(makeMesh('axe_top_finial_spike', spikeGeo, matEdge));
    topSpike.position.set(0, topSpikeBaseY, 0);
    animGroup.add(topSpike);
    spikeGeo.dispose();

    const coreY = headY + L.socketH * 0.36;
    const coreZ = 0.072 * S;
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.058 * S, 0.032 * S, 0.010 * S, 2, 2.4), 0.12);
    const cradle = makeMesh('axe_core_cradle', cradleGeo, matBrass);
    cradle.position.set(0, coreY, coreZ - 0.018 * S);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    corePivot.add(makeMesh('axe_ember_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 6, 12);
        const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.014 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.020 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('axe_pommel_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.072 * S, -0.010 * S],
            [0.014 * S, -0.145 * S, -0.016 * S]
        ], [0.018 * S, 0.026 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.18 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, topSpikeBaseY + L.topSpikeH, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}