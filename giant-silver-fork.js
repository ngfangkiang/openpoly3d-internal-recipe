// Asset: giant_silver_fork | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed stylized baroque silver fork melee weapon with sculpted curved tines, hallmark bolster, spinning gem core, and optional skinned napkin ribbon.

export const meta = {
    id: 'giant_silver_fork',
    name: 'Giant Silver Fork',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'fork', 'silverware', 'giant', 'cutlery', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'sterling', options: ['sterling', 'royal_gilt', 'obsidian_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tineLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        forkWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.04 },
        hasNapkinRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Banquet Sterling', values: { finish: 'sterling', accentColor: '', tineLength: 0.56, forkWidth: 0.36, hasNapkinRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dessert Fork', values: { finish: 'sterling', accentColor: '', tineLength: 0.42, forkWidth: 0.28, hasNapkinRibbon: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Feast Fork', values: { finish: 'royal_gilt', accentColor: '', tineLength: 0.72, forkWidth: 0.46, hasNapkinRibbon: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Silverware', values: { finish: 'obsidian_silver', accentColor: '#00E5FF', tineLength: 0.60, forkWidth: 0.36, hasNapkinRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Carving Fork', values: { finish: 'royal_gilt', accentColor: '#FF9E2C', tineLength: 0.50, forkWidth: 0.44, hasNapkinRibbon: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['giant_silver_spoon', 'giant_carving_knife', 'royal_banquet_platter', 'chef_toque_hat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['sterling', 'royal_gilt', 'obsidian_silver'], 'sterling');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tineLength = clamp(options.tineLength, 0.42, 0.72, 0.56);
    const forkWidth = clamp(options.forkWidth, 0.28, 0.46, 0.36);
    const hasNapkinRibbon = options.hasNapkinRibbon !== undefined ? Boolean(options.hasNapkinRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, tineLength, forkWidth, hasNapkinRibbon, nightMode, scale: S });

    const rarityMap = { sterling: 'rare', royal_gilt: 'legendary', obsidian_silver: 'epic' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'rare'
    });

    const PALETTES = {
        sterling: { silver: '#DDE5EE', trim: '#B8C4D2', core: '#3D4552', grip: '#4E3524', ribbon: '#C93B4B', glow: '#5EC8FF' },
        royal_gilt: { silver: '#E4EAF0', trim: '#D4A24C', core: '#36323D', grip: '#5A2A32', ribbon: '#2F6FD6', glow: '#FFAE38' },
        obsidian_silver: { silver: '#B8C6D6', trim: '#6B778C', core: '#262B36', grip: '#2D2838', ribbon: '#7A42B8', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.sterling;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.027 * S,
        tailLen: 0.22 * S,
        tailThickX: 0.032 * S,
        neckLen: 0.24 * S,
        bolsterW: forkWidth * 0.64 * S,
        bolsterThickX: 0.056 * S,
        forkW: forkWidth * S,
        headThickX: 0.040 * S,
        shoulderH: 0.135 * S,
        tineLen: tineLength * S,
        rTineOuter: 0.022 * S,
        rTineInner: 0.019 * S,
        rTineTip: 0.0055 * S,
        rGem: 0.034 * S,
        rRivet: 0.011 * S
    });

    const matSilver = makeMat('mat_fork_silver', 'metal_hardware', {
        color: pal.silver, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTrim = makeMat('mat_fork_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_fork_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_fork_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matRibbon = makeMat('mat_fork_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_fork_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.sterling;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fork_silver) matByName.mat_fork_silver.color.set(p.silver);
        if (matByName.mat_fork_trim) matByName.mat_fork_trim.color.set(p.trim);
        if (matByName.mat_fork_core) matByName.mat_fork_core.color.set(p.core);
        if (matByName.mat_fork_grip) matByName.mat_fork_grip.color.set(p.grip);
        if (matByName.mat_fork_ribbon) matByName.mat_fork_ribbon.color.set(p.ribbon);
        if (matByName.mat_fork_gem) {
            matByName.mat_fork_gem.color.set(g);
            setDayEmissive(matByName.mat_fork_gem, g, 0.32);
            setNightEmissive(matByName.mat_fork_gem, g, 1.45);
        }
    });

    const shaftGroup = markNamedPart(makeGroup('fork_shaft_assembly'));
    animGroup.add(shaftGroup);

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'fork_grip'
    });
    shaftGroup.add(markNamedPart(gripRes.group));

    const tailTopY = gripRes.pommelBottomY + 0.018 * S;
    const tailBotY = tailTopY - L.tailLen;
    const tailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0],
        [-0.036 * S, -0.088 * S],
        [-0.058 * S, -0.172 * S],
        [-0.042 * S, -0.214 * S],
        [0, -L.tailLen],
        [0.042 * S, -0.214 * S],
        [0.058 * S, -0.172 * S],
        [0.036 * S, -0.088 * S],
        [0.022 * S, 0]
    ], L.tailThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const tailMesh = markNamedPart(makeMesh('fork_handle_tail', tailGeo, matSilver));
    tailMesh.position.set(0, tailTopY, 0);
    shaftGroup.add(tailMesh);
    tailGeo.dispose();

    const tailInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.tailThickX + 0.014 * S, 0.105 * S, 0.054 * S, 0.010 * S, 2, 2.4
    ));
    const tailInlay = makeMesh('fork_tail_medallion', tailInlayGeo, matTrim);
    tailInlay.position.set(0, tailTopY - 0.142 * S, 0);
    shaftGroup.add(tailInlay);
    tailInlayGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.042 * S],
        [0.012 * S, -0.038 * S],
        [0.024 * S, -0.022 * S],
        [0.018 * S, -0.008 * S],
        [0.026 * S, 0.010 * S],
        [0, 0.010 * S]
    ], 14), 0.12);
    const finialMesh = markNamedPart(makeMesh('fork_pommel_finial', finialGeo, matTrim));
    finialMesh.position.set(0, tailBotY + 0.006 * S, 0);
    shaftGroup.add(finialMesh);
    finialGeo.dispose();
    const finialBotY = tailBotY - 0.036 * S;

    const neckBotY = gripRes.topY - 0.014 * S;
    const neckTopY = neckBotY + L.neckLen;
    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.033 * S, 0],
        [0.036 * S, 0.024 * S],
        [0.024 * S, 0.055 * S],
        [0.021 * S, 0.125 * S],
        [0.027 * S, 0.190 * S],
        [0.039 * S, L.neckLen],
        [0, L.neckLen]
    ], 16), 0.14);
    const neckMesh = markNamedPart(makeMesh('fork_neck_shaft', neckGeo, matSilver));
    neckMesh.position.set(0, neckBotY, 0);
    shaftGroup.add(neckMesh);
    neckGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.031 * S, 0.0075 * S, 8, 16);
    ringGeo.rotateX(Math.PI * 0.5);
    const lowerNeckRing = makeMesh('fork_neck_ring_lower', ringGeo, matTrim);
    lowerNeckRing.position.set(0, neckBotY + 0.046 * S, 0);
    shaftGroup.add(lowerNeckRing);
    const upperNeckRing = makeMesh('fork_neck_ring_upper', ringGeo, matTrim);
    upperNeckRing.position.set(0, neckTopY - 0.032 * S, 0);
    upperNeckRing.scale.set(1.18, 1.0, 1.18);
    shaftGroup.add(upperNeckRing);
    ringGeo.dispose();

    const collarY = neckTopY + 0.018 * S;
    const bolsterCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bolsterThickX + 0.014 * S, 0.078 * S, 0.122 * S, 0.014 * S, 2, 2.5
    ));
    const bolsterCollar = markNamedPart(makeMesh('fork_bolster_collar', bolsterCollarGeo, matCore));
    bolsterCollar.position.set(0, collarY, 0);
    shaftGroup.add(bolsterCollar);
    bolsterCollarGeo.dispose();

    const hallmarkMat = makeCanvasDecal('mat_fork_hallmark', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.silver;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, w * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.silver;
        ctx2d.font = 'bold 52px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('925', w * 0.5, h * 0.48, w * 0.52);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.18, 12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34 });
    mountSurfaceDecal('fork_hallmark_crest_l', bolsterCollar, hallmarkMat, [0.058 * S, 0.058 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: shaftGroup
    });
    mountSurfaceDecal('fork_hallmark_crest_r', bolsterCollar, hallmarkMat, [0.058 * S, 0.058 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: shaftGroup
    });

    const bolsterY = collarY + 0.068 * S;
    const hwB = L.bolsterW * 0.5;
    for (const sz of [-1, 1]) {
        const scrollPts = [
            [sz * 0.042 * S, -0.044 * S],
            [sz * (hwB * 0.72), -0.036 * S],
            [sz * hwB, 0.006 * S],
            [sz * (hwB * 0.90), 0.046 * S],
            [sz * (hwB * 0.48), 0.054 * S],
            [sz * 0.038 * S, 0.022 * S]
        ];
        if (sz < 0) scrollPts.reverse();
        const scrollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            scrollPts, L.bolsterThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }
        ), 0.14);
        const scrollMesh = markNamedPart(makeMesh(`fork_bolster_scroll_${sz > 0 ? 'f' : 'b'}`, scrollGeo, matTrim));
        scrollMesh.position.set(0, bolsterY, 0);
        shaftGroup.add(scrollMesh);
        scrollGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.bolsterThickX * 0.76, 0.042 * S, 0.042 * S, 0.010 * S, 2, 2.4
        ));
        const boss = makeMesh(`fork_scroll_boss_${sz > 0 ? 'f' : 'b'}`, bossGeo, matCore);
        boss.position.set(0, bolsterY + 0.008 * S, sz * (hwB - 0.010 * S));
        shaftGroup.add(boss);
        bossGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`fork_scroll_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSilver);
            riv.position.set(sx * (L.bolsterThickX * 0.49), bolsterY + 0.004 * S, sz * (hwB * 0.62));
            shaftGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bolsterY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('fork_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const forkHeadGroup = markNamedPart(makeGroup('fork_head_assembly'));
    animGroup.add(forkHeadGroup);

    const shoulderY = bolsterY + 0.036 * S;
    const hwF = L.forkW * 0.5;
    const shoulderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hwB * 0.62, 0],
        [-hwF * 0.96, L.shoulderH * 0.42],
        [-hwF, L.shoulderH],
        [-hwF * 0.66, L.shoulderH * 0.92],
        [-hwF * 0.30, L.shoulderH * 0.88],
        [0, L.shoulderH * 0.92],
        [hwF * 0.30, L.shoulderH * 0.88],
        [hwF * 0.66, L.shoulderH * 0.92],
        [hwF, L.shoulderH],
        [hwF * 0.96, L.shoulderH * 0.42],
        [hwB * 0.62, 0]
    ], L.headThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.015 * S, bevelSegments: 2 }), 0.16);
    const shoulderMesh = markNamedPart(makeMesh('fork_shoulder_heel', shoulderGeo, matSilver));
    shoulderMesh.position.set(0, shoulderY, 0);
    forkHeadGroup.add(shoulderMesh);
    shoulderGeo.dispose();

    const shoulderBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headThickX + 0.014 * S, 0.034 * S, L.forkW * 0.78, 0.009 * S, 2, 2.5
    ));
    const shoulderBand = markNamedPart(makeMesh('fork_shoulder_band', shoulderBandGeo, matTrim));
    shoulderBand.position.set(0, shoulderY + L.shoulderH * 0.56, 0);
    forkHeadGroup.add(shoulderBand);
    shoulderBandGeo.dispose();

    const shoulderCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headThickX + 0.022 * S, 0.018 * S, L.forkW * 0.56, 0.006 * S, 2, 2.5
    ));
    const shoulderCore = makeMesh('fork_shoulder_inlay', shoulderCoreGeo, matCore);
    shoulderCore.position.set(0, shoulderY + L.shoulderH * 0.56, 0);
    forkHeadGroup.add(shoulderCore);
    shoulderCoreGeo.dispose();

    const tineBaseY = shoulderY + L.shoulderH * 0.76;
    const zFracs = [-0.43, -0.145, 0.145, 0.43];
    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));

    for (const [idx, zFrac] of zFracs.entries()) {
        const isOuter = idx === 0 || idx === 3;
        const zRoot = zFrac * L.forkW;
        const tLen = isOuter ? L.tineLen * 0.94 : L.tineLen;
        const rBase = isOuter ? L.rTineOuter : L.rTineInner;
        const pts = [
            [0, tineBaseY, zRoot],
            [-0.016 * S, tineBaseY + tLen * 0.26, zRoot * 1.02],
            [-0.020 * S, tineBaseY + tLen * 0.56, zRoot * 1.00],
            [-0.004 * S, tineBaseY + tLen * 0.82, zRoot * 0.95],
            [0.024 * S, tineBaseY + tLen, zRoot * 0.89]
        ];
        const radii = [rBase, rBase * 0.90, rBase * 0.76, rBase * 0.55, L.rTineTip];
        const tineGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, radii, 16, 10, {
            profile: 'd_trim', aspect: 0.70, normalHint: [1, 0, 0], capEnds: true
        }), 0.16);
        const tineMesh = markNamedPart(makeMesh(`fork_tine_${idx + 1}`, tineGeo, matSilver));
        forkHeadGroup.add(tineMesh);
        tineGeo.dispose();

        const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.headThickX * 0.94, 0.032 * S, rBase * 2.25, 0.008 * S, 2, 2.4
        ));
        const ferrule = makeMesh(`fork_tine_ferrule_${idx + 1}`, ferruleGeo, matTrim);
        ferrule.position.set(-0.002 * S, tineBaseY + 0.024 * S, zRoot);
        forkHeadGroup.add(ferrule);
        ferruleGeo.dispose();

        if (!isOuter && roleProfile.enableEnergyCore) {
            for (const sx of [-1, 1]) {
                const stud = makeMesh(`fork_tine_gem_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, studGeo, matGem, false);
                stud.position.set(sx * (L.headThickX * 0.48), tineBaseY + 0.024 * S, zRoot);
                forkHeadGroup.add(stud);
            }
        }
    }
    studGeo.dispose();

    const valleyFracs = [-0.288, 0, 0.288];
    const beadGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headThickX * 0.80, 0.026 * S, 0.032 * S, 0.008 * S, 2, 2.4
    ));
    for (const [vIdx, vFrac] of valleyFracs.entries()) {
        const bead = makeMesh(`fork_valley_bridge_${vIdx + 1}`, beadGeo, matCore);
        bead.position.set(0, shoulderY + L.shoulderH * 0.88, vFrac * L.forkW);
        forkHeadGroup.add(bead);
    }
    beadGeo.dispose();

    if (hasNapkinRibbon) {
        const pommelRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('fork_pommel_ring', pommelRingGeo, matTrim);
        pommelRing.position.set(0, finialBotY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        pommelRingGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, 0.026 * S, 0.006 * S, 2, 2.4));
        const clasp = makeMesh('fork_ribbon_clasp', claspGeo, matCore);
        clasp.position.set(0, finialBotY - 0.022 * S, 0);
        animGroup.add(clasp);
        claspGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, finialBotY - 0.024 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const ribbon = makeSkinnedTube('fork_napkin_ribbon', [
            [0, 0, 0],
            [0.010 * S, -0.072 * S, -0.012 * S],
            [0.018 * S, -0.145 * S, -0.020 * S]
        ], [0.018 * S, 0.028 * S, 0.010 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of ribbon.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    const forkTipY = tineBaseY + L.tineLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0.024 * S, forkTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(shaftGroup, { name: 'col_fork_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(forkHeadGroup, { name: 'col_fork_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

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