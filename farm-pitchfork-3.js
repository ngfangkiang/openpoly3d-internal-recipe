// Asset: farm_pitchfork | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Chunky vinyl-chibi farm pitchfork with forged iron yoke, curved tines, and harvest charm.

export const meta = {
    id: 'farm_pitchfork',
    name: 'Harvest Farm Pitchfork',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'harvest_tool'],
    sceneTags: ['farm', 'pitchfork', 'tool', 'polearm', 'harvest', 'rustic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'harvest_oak', options: ['harvest_oak', 'weathered_barn', 'gilded_fair'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.15, min: 0.90, max: 1.40, step: 0.05 },
        tineCount: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasHarvestCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harvest Oak Pitchfork', values: { finish: 'harvest_oak', accentColor: '', shaftLength: 1.15, tineCount: 4, hasHarvestCharm: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Barn Three-Tine Fork', values: { finish: 'weathered_barn', accentColor: '', shaftLength: 0.90, tineCount: 3, hasHarvestCharm: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Fair Five-Tine', values: { finish: 'gilded_fair', accentColor: '', shaftLength: 1.40, tineCount: 5, hasHarvestCharm: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Harvest Fork', values: { finish: 'harvest_oak', accentColor: '#FF9E2C', shaftLength: 1.20, tineCount: 4, hasHarvestCharm: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Haymaker Fork', values: { finish: 'weathered_barn', accentColor: '#56A846', shaftLength: 1.05, tineCount: 5, hasHarvestCharm: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_wheelbarrow', 'golden_hay_bale', 'rustic_barn_lantern', 'farmer_straw_hat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['harvest_oak', 'weathered_barn', 'gilded_fair'], 'harvest_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.90, 1.40, 1.15);
    const tineCount = clampInt(options.tineCount, 3, 5, 4);
    const hasHarvestCharm = options.hasHarvestCharm !== undefined ? Boolean(options.hasHarvestCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, tineCount, hasHarvestCharm, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: finish === 'gilded_fair' ? 'epic' : 'rare' });

    const PALETTES = {
        harvest_oak: { wood: '#9C6B3F', iron: '#3D444E', tine: '#B8C4D0', brass: '#D4A24C', leather: '#5A3A22', rope: '#C8A878', ribbon: '#C93B4B', glow: '#FF9E2C' },
        weathered_barn: { wood: '#6E4726', iron: '#343A42', tine: '#9AA6B4', brass: '#A98448', leather: '#462D1C', rope: '#B0966C', ribbon: '#3B8C5A', glow: '#F2B84B' },
        gilded_fair: { wood: '#A87442', iron: '#434C59', tine: '#D4DEE8', brass: '#E2B454', leather: '#6B3E26', rope: '#D8BE8C', ribbon: '#2F6FD6', glow: '#FFB84D' }
    };
    const pal = PALETTES[finish] || PALETTES.harvest_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftLen = shaftLength * S;
    const shaftBotY = -0.52 * shaftLen;
    const shaftTopY = 0.48 * shaftLen;
    const socketBotY = shaftTopY - 0.14 * S;
    const socketTopY = shaftTopY + 0.08 * S;
    const yokeY = socketTopY + 0.025 * S;
    const yokeWidth = (0.25 + (tineCount - 3) * 0.075) * S;
    const tineLen = 0.39 * S;

    const L = strictLayout({
        S,
        tineCount,
        hasHarvestCharm,
        shaftLen,
        shaftBotY,
        shaftTopY,
        offhandY: -0.26 * shaftLen,
        rShaft: 0.023 * S,
        rGripSwell: 0.027 * S,
        socketBotY,
        socketTopY,
        rSocketBot: 0.028 * S,
        rSocketTop: 0.036 * S,
        yokeY,
        yokeWidth,
        yokeThickX: 0.048 * S,
        yokeH: 0.064 * S,
        tineLen,
        tineBaseY: yokeY + 0.014 * S,
        tineTipY: yokeY + 0.014 * S + tineLen
    });

    const matWood = makeMat('mat_pf_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matIron = makeMat('mat_pf_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal' });
    const matTine = makeMat('mat_pf_tine', 'metal_hardware', { color: pal.tine, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_pf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matLeather = makeMat('mat_pf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matRope = makeMat('mat_pf_rope', 'secondary_trim', { color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matRibbon = makeMat('mat_pf_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matAmber = makeMat('mat_pf_amber', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.harvest_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pf_wood) matByName.mat_pf_wood.color.set(p.wood);
        if (matByName.mat_pf_iron) matByName.mat_pf_iron.color.set(p.iron);
        if (matByName.mat_pf_tine) matByName.mat_pf_tine.color.set(p.tine);
        if (matByName.mat_pf_brass) matByName.mat_pf_brass.color.set(p.brass);
        if (matByName.mat_pf_leather) matByName.mat_pf_leather.color.set(p.leather);
        if (matByName.mat_pf_rope) matByName.mat_pf_rope.color.set(p.rope);
        if (matByName.mat_pf_ribbon) matByName.mat_pf_ribbon.color.set(p.ribbon);
        if (matByName.mat_pf_amber) {
            matByName.mat_pf_amber.color.set(g);
            setDayEmissive(matByName.mat_pf_amber, g, 0.28);
            setNightEmissive(matByName.mat_pf_amber, g, 1.45);
        }
    });

    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY + 0.015 * S],
        [L.rShaft * 1.15, L.shaftBotY + 0.015 * S],
        [L.rShaft * 1.24, L.shaftBotY + 0.06 * S],
        [L.rShaft * 0.96, L.offhandY - 0.09 * S],
        [L.rGripSwell * 0.96, L.offhandY],
        [L.rShaft * 0.95, L.offhandY + 0.09 * S],
        [L.rShaft * 0.96, -0.095 * S],
        [L.rGripSwell, 0],
        [L.rShaft * 0.96, 0.095 * S],
        [L.rShaft * 1.02, L.socketBotY - 0.04 * S],
        [L.rShaft * 1.10, L.shaftTopY],
        [0, L.shaftTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('pitchfork_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY - 0.022 * S],
        [L.rShaft * 0.72, L.shaftBotY - 0.018 * S],
        [L.rShaft * 1.30, L.shaftBotY + 0.008 * S],
        [L.rShaft * 1.34, L.shaftBotY + 0.048 * S],
        [L.rShaft * 1.22, L.shaftBotY + 0.068 * S],
        [0, L.shaftBotY + 0.068 * S]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('pitchfork_butt_cap', buttCapGeo, matIron)));
    buttCapGeo.dispose();

    const buttStudGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    const buttStud = makeMesh('pitchfork_butt_stud', buttStudGeo, matBrass);
    buttStud.position.set(0, L.shaftBotY - 0.022 * S, 0);
    animGroup.add(buttStud);
    buttStudGeo.dispose();

    const addGripWrap = (prefix, centerY, halfH, turns) => {
        const wrapGeo = wrapRibbonOnSurface(L.rGripSwell * 1.01, centerY - halfH, centerY + halfH, {
            turns, samples: 40, thickness: 0.0055 * S, width: 0.017 * S, embed: 0.002 * S, profile: 'strap'
        });
        animGroup.add(markNamedPart(makeMesh(`${prefix}_wrap`, wrapGeo, matLeather)));
        wrapGeo.dispose();

        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S],
            [L.rGripSwell * 1.12, -0.012 * S],
            [L.rGripSwell * 1.24, 0],
            [L.rGripSwell * 1.12, 0.012 * S],
            [0, 0.012 * S]
        ], 14), 0.12);
        for (const [idx, sy] of [-1, 1].entries()) {
            const ring = makeMesh(`${prefix}_ring_${idx === 0 ? 'bot' : 'top'}`, ringGeo, matBrass);
            ring.position.set(0, centerY + sy * (halfH + 0.008 * S), 0);
            animGroup.add(ring);
        }
        ringGeo.dispose();
    };
    addGripWrap('grip_primary', 0, 0.085 * S, 4.5);
    addGripWrap('grip_offhand', L.offhandY, 0.072 * S, 3.8);

    const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.socketBotY],
        [L.rSocketBot, L.socketBotY],
        [L.rSocketBot * 1.12, L.socketBotY + 0.022 * S],
        [L.rSocketBot * 1.04, L.socketBotY + 0.065 * S],
        [L.rSocketTop * 0.96, L.shaftTopY - 0.01 * S],
        [L.rSocketTop * 1.18, L.socketTopY - 0.025 * S],
        [L.rSocketTop * 1.08, L.socketTopY + 0.018 * S],
        [0, L.socketTopY + 0.018 * S]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('socket_ferrule_cone', socketGeo, matIron)));
    socketGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [L.rSocketBot * 1.16, -0.016 * S],
        [L.rSocketBot * 1.32, 0],
        [L.rSocketBot * 1.16, 0.016 * S],
        [0, 0.016 * S]
    ], 16), 0.14);
    const socketCollar = makeMesh('socket_collar_ring', collarGeo, matBrass);
    socketCollar.position.set(0, L.socketBotY + 0.014 * S, 0);
    animGroup.add(socketCollar);
    collarGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.135 * S, 0.028 * S, 0.004 * S, 2, 2.4), 0.12);
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const strap = makeMesh(`socket_tang_strap_${sx > 0 ? 'px' : 'nx'}`, strapGeo, matIron);
        strap.position.set(sx * (L.rSocketBot * 0.92), L.socketBotY + 0.055 * S, 0);
        animGroup.add(strap);
        for (const [rIdx, ry] of [L.socketBotY + 0.032 * S, L.socketBotY + 0.088 * S].entries()) {
            const riv = makeMesh(`socket_rivet_${sx > 0 ? 'px' : 'nx'}_${rIdx}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rSocketBot * 0.92 + 0.007 * S), ry, 0);
            animGroup.add(riv);
        }
    }
    strapGeo.dispose();

    const hw = L.yokeWidth * 0.5;
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.008 * S],
        [-hw * 0.68, -0.022 * S],
        [-0.044 * S, -0.034 * S],
        [0.044 * S, -0.034 * S],
        [hw * 0.68, -0.022 * S],
        [hw, 0.008 * S],
        [hw * 0.93, 0.032 * S],
        [0, 0.028 * S],
        [-hw * 0.93, 0.032 * S]
    ], L.yokeThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const yokeMesh = markNamedPart(makeMesh('pitchfork_yoke', yokeGeo, matIron));
    yokeMesh.position.set(0, L.yokeY, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const recessW = L.yokeWidth * 0.58;
    const recessH = 0.032 * S;
    const recessD = 0.014 * S;
    for (const sx of [-1, 1]) {
        const recGeo = bakeConvexEdgeHighlight(makeRecessedPanel(recessD, recessH, recessW, 0.006 * S, 0.005 * S, 0.002 * S, { upAxis: sx > 0 ? '+x' : '-x' }), 0.12);
        const recMesh = makeMesh(`yoke_recess_${sx > 0 ? 'px' : 'nx'}`, recGeo, matIron);
        recMesh.position.set(sx * (L.yokeThickX * 0.5 + recessD * 0.5 - 0.002 * S), L.yokeY + 0.002 * S, 0);
        animGroup.add(recMesh);
        recGeo.dispose();
    }

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.052 * S, 0.052 * S, 0.005 * S, 2, 2.4), 0.14);
    const plaquePx = markNamedPart(makeMesh('yoke_medallion_px', plaqueGeo, matBrass));
    plaquePx.position.set(L.yokeThickX * 0.5 + 0.011 * S, L.yokeY + 0.002 * S, 0);
    animGroup.add(plaquePx);
    const plaqueNx = makeMesh('yoke_medallion_nx', plaqueGeo, matBrass);
    plaqueNx.position.set(-(L.yokeThickX * 0.5 + 0.011 * S), L.yokeY + 0.002 * S, 0);
    animGroup.add(plaqueNx);
    plaqueGeo.dispose();

    const wheatDecalMat = makeCanvasDecal('mat_pf_wheat_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3A2A1E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#F6D37B';
        ctx2d.lineWidth = 9;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.80);
        ctx2d.lineTo(w * 0.5, h * 0.22);
        ctx2d.stroke();
        for (let i = 0; i < 3; i++) {
            const py = h * (0.64 - i * 0.14);
            for (const dir of [-1, 1]) {
                ctx2d.beginPath();
                ctx2d.moveTo(w * 0.5, py);
                ctx2d.quadraticCurveTo(w * (0.5 + dir * 0.16), py - h * 0.04, w * (0.5 + dir * 0.20), py - h * 0.14);
                ctx2d.stroke();
            }
        }
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.26, clipCircle: true });
    mountSurfaceDecal('yoke_wheat_decal', plaquePx, wheatDecalMat, [0.040 * S, 0.040 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const backStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const backStud = makeMesh('yoke_back_ember_stud', backStudGeo, matAmber, false);
    backStud.position.set(-(L.yokeThickX * 0.5 + 0.019 * S), L.yokeY + 0.002 * S, 0);
    animGroup.add(backStud);
    backStudGeo.dispose();

    const endBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeThickX * 0.86, 0.036 * S, 0.032 * S, 0.008 * S, 2, 2.4), 0.14);
    for (const sz of [-1, 1]) {
        const endBoss = makeMesh(`yoke_end_boss_${sz > 0 ? 'f' : 'b'}`, endBossGeo, matBrass);
        endBoss.position.set(0, L.yokeY + 0.012 * S, sz * (hw - 0.008 * S));
        animGroup.add(endBoss);

        makeStrutBetween(
            `yoke_gusset_${sz > 0 ? 'f' : 'b'}`,
            [0, L.socketBotY + 0.052 * S, sz * (L.rSocketBot * 0.65)],
            [0, L.yokeY - 0.012 * S, sz * (hw * 0.72)],
            [0.010 * S, 0.009 * S],
            matIron,
            { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );

        for (const sx of [-1, 1]) {
            const yokeRiv = makeMesh(`yoke_rivet_${sx > 0 ? 'px' : 'nx'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            yokeRiv.position.set(sx * (L.yokeThickX * 0.5 + 0.002 * S), L.yokeY + 0.004 * S, sz * (hw * 0.72));
            animGroup.add(yokeRiv);
        }
    }
    endBossGeo.dispose();
    rivetGeo.dispose();

    const tineCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [0.019 * S, -0.014 * S],
        [0.022 * S, 0.004 * S],
        [0.016 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 12), 0.14);

    const spanHalf = hw * 0.84;
    for (let i = 0; i < L.tineCount; i++) {
        const u = L.tineCount > 1 ? (i / (L.tineCount - 1)) * 2 - 1 : 0;
        const z0 = u * spanHalf;
        const flare = Math.abs(u) * 0.018 * S * Math.sign(u);

        const collar = makeMesh(`tine_collar_${i}`, tineCollarGeo, matBrass);
        collar.position.set(0, L.tineBaseY + 0.008 * S, z0);
        animGroup.add(collar);

        const tinePts = [
            [0, L.tineBaseY - 0.010 * S, z0],
            [0.012 * S, L.tineBaseY + L.tineLen * 0.22, z0 + flare * 0.75],
            [0.032 * S, L.tineBaseY + L.tineLen * 0.55, z0 + flare],
            [0.042 * S, L.tineBaseY + L.tineLen * 0.82, z0 + flare * 0.92],
            [0.033 * S, L.tineTipY, z0 + flare * 0.82]
        ];
        const tineGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            tinePts,
            [0.0135 * S, 0.012 * S, 0.010 * S, 0.0068 * S, 0.0030 * S],
            14, 8,
            { profile: 'blade_lock', aspect: 0.76, normalHint: [1, 0, 0], capEnds: true }
        ), 0.18);
        animGroup.add(markNamedPart(makeMesh(`pitchfork_tine_${i}`, tineGeo, matTine)));
        tineGeo.dispose();
    }
    tineCollarGeo.dispose();

    if (L.hasHarvestCharm) {
        const ropeGeo = wrapRibbonOnSurface(L.rShaft * 1.06, L.socketBotY - 0.072 * S, L.socketBotY + 0.002 * S, {
            turns: 4.5, samples: 44, thickness: 0.0065 * S, width: 0.015 * S, embed: 0.002 * S, profile: 'round'
        });
        animGroup.add(markNamedPart(makeMesh('harvest_rope_wrap', ropeGeo, matRope)));
        ropeGeo.dispose();

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.036 * S, 0.005 * S, 2, 2.4), 0.12);
        const lug = makeMesh('harvest_charm_lug', lugGeo, matBrass);
        lug.position.set(0, L.socketBotY - 0.032 * S, L.rShaft + 0.014 * S);
        animGroup.add(lug);
        lugGeo.dispose();

        const charmRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0042 * S, 6, 12);
        const charmRing = makeMesh('harvest_charm_ring', charmRingGeo, matBrass);
        charmRing.position.set(0, L.socketBotY - 0.048 * S, L.rShaft + 0.028 * S);
        charmRing.rotation.y = Math.PI * 0.5;
        animGroup.add(charmRing);
        charmRingGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.socketBotY - 0.078 * S, L.rShaft + 0.028 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
        corePivot.add(makeMesh('harvest_core_gem', gemGeo, matAmber, false));
        gemGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0.014 * S],
            [0.014 * S, 0.014 * S],
            [0.018 * S, 0.022 * S],
            [0.008 * S, 0.028 * S],
            [0, 0.028 * S]
        ], 10);
        corePivot.add(makeMesh('harvest_core_cap', capGeo, matBrass));
        capGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.socketBotY - 0.052 * S, L.rShaft + 0.038 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('harvest_ribbon_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.062 * S, 0.014 * S],
            [0.010 * S, -0.132 * S, 0.022 * S]
        ], [0.014 * S, 0.022 * S, 0.008 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0.033 * S, L.tineTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_pitchfork_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}