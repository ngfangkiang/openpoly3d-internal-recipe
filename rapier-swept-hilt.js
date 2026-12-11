// Asset: rapier_swept_hilt | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Swept-Hilt Rapier: dark ricasso core, diamond blade, swept cage & quillons, wrapped grip, core gem & skinned tassel.

export const meta = {
    id: 'rapier_swept_hilt',
    name: 'Swept-Hilt Duelist Rapier',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'rapier', 'swept_hilt', 'duelist', 'paladin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.76, max: 1.12, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        basketStyle: { type: 'select', group: 'structure', default: 'full_swept', options: ['open_duelist', 'full_swept', 'royal_filigree'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cavalier Swept-Hilt', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.94, guardWidth: 0.26, basketStyle: 'full_swept', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fencer Foil', values: { rarity: 'rare', accentColor: '', bladeLength: 0.76, guardWidth: 0.20, basketStyle: 'open_duelist', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Royal Court Estoc', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.12, guardWidth: 0.34, basketStyle: 'royal_filigree', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Duelist', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.98, guardWidth: 0.28, basketStyle: 'full_swept', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Venetian Filigree', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.88, guardWidth: 0.32, basketStyle: 'royal_filigree', nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['buckler_parry_shield', 'duelist_feathered_tricorne', 'cavalier_vinyl_fencer', 'ornate_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.76, 1.12, 0.94);
    const guardWidth = clamp(options.guardWidth, 0.20, 0.34, 0.26);
    const basketStyle = pick(options.basketStyle, ['open_duelist', 'full_swept', 'royal_filigree'], 'full_swept');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, basketStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C6D2DE', guard: '#9AA6B5', core: '#2E3540', grip: '#4A3324', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#BCC7DA', guard: '#6A568C', core: '#242834', grip: '#3B283A', cloth: '#A371F7', glow: '#A371F7' },
        legendary: { blade: '#DFE7F0', guard: '#D4A24C', core: '#2D323C', grip: '#5A3A22', cloth: '#C93B4B', glow: '#F2A93B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasFullCage = basketStyle !== 'open_duelist';
    const hasFiligree = basketStyle === 'royal_filigree';

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.022 * S,
        guardW: guardWidth * S,
        guardThickX: 0.056 * S,
        ricassoH: 0.092 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.088 * S,
        bladeWShoulder: 0.098 * S,
        bladeThickX: 0.036 * S,
        bowZ: 0.112 * S,
        basketX: (0.068 + (guardWidth - 0.20) * 0.18) * S,
        rBarMain: 0.0105 * S,
        rBarSub: 0.0082 * S,
        rBoss: 0.0135 * S
    });

    const matBlade = makeMat('mat_rapier_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_rapier_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_rapier_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_rapier_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_rapier_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_rapier_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rapier_blade) matByName.mat_rapier_blade.color.set(p.blade);
        if (matByName.mat_rapier_guard) matByName.mat_rapier_guard.color.set(p.guard);
        if (matByName.mat_rapier_core) matByName.mat_rapier_core.color.set(p.core);
        if (matByName.mat_rapier_grip) matByName.mat_rapier_grip.color.set(p.grip);
        if (matByName.mat_rapier_cloth) matByName.mat_rapier_cloth.color.set(p.cloth);
        if (matByName.mat_rapier_gem) {
            matByName.mat_rapier_gem.color.set(g);
            setDayEmissive(matByName.mat_rapier_gem, g, 0.32);
            setNightEmissive(matByName.mat_rapier_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'rapier_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelTopY = gripRes.pommelBottomY + 0.018 * S;
    const pommelUrnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.056 * S], [0.018 * S, -0.052 * S], [0.036 * S, -0.036 * S],
        [0.042 * S, -0.018 * S], [0.032 * S, 0.002 * S], [0.024 * S, 0.016 * S], [0, 0.018 * S]
    ], lodSeg(16, 10)), 0.12);
    const pommelUrn = markNamedPart(makeMesh('rapier_pommel_urn', pommelUrnGeo, matGuard));
    pommelUrn.position.set(0, pommelTopY, 0);
    animGroup.add(pommelUrn);
    pommelUrnGeo.dispose();

    const pommelBottomY = pommelTopY - 0.056 * S;
    const peenGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [0.013 * S, -0.014 * S], [0.015 * S, 0.004 * S], [0, 0.008 * S]
    ], lodSeg(12, 8)), 0.10);
    const peenMesh = makeMesh('rapier_pommel_peen', peenGeo, matCore);
    peenMesh.position.set(0, pommelBottomY + 0.004 * S, 0);
    animGroup.add(peenMesh);
    peenGeo.dispose();

    const guardY = gripRes.topY + 0.022 * S;
    const hw = L.guardW * 0.5;
    const ecussonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.048 * S, -0.024 * S], [0, -0.038 * S], [0.048 * S, -0.024 * S],
        [0.058 * S, 0.012 * S], [0.036 * S, 0.038 * S], [0, 0.048 * S],
        [-0.036 * S, 0.038 * S], [-0.058 * S, 0.012 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', ecussonGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    ecussonGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, L.ricassoH, L.bladeWBase * 1.14, 0.010 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.058 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const forteCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.68, -0.014 * S], [L.bladeWBase * 0.68, -0.014 * S],
        [L.bladeWBase * 0.56, 0.020 * S], [0, 0.032 * S], [-L.bladeWBase * 0.56, 0.020 * S]
    ], L.guardThickX * 0.86, 0.008 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    const forteCollar = markNamedPart(makeMesh('blade_forte_collar', forteCollarGeo, matGuard));
    forteCollar.position.set(0, guardY + 0.104 * S, 0);
    animGroup.add(forteCollar);
    forteCollarGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.010 * S, 0.004 * S], [0.022 * S, 0.020 * S],
        [0.020 * S, 0.036 * S], [0.009 * S, 0.044 * S], [0, 0.046 * S]
    ], lodSeg(12, 8)), 0.12);

    const quillonFwdPts = [
        [0, guardY + 0.004 * S, 0.022 * S],
        [0, guardY + 0.014 * S, hw * 0.52],
        [0, guardY + 0.040 * S, hw]
    ];
    const quillonFwdGeo = bakeConvexEdgeHighlight(makeTaperedTube(quillonFwdPts, [L.rBarMain * 1.25, L.rBarMain * 1.0, L.rBarMain * 0.9], lodSeg(14, 10), lodSeg(10, 8)));
    animGroup.add(markNamedPart(makeMesh('quillon_fwd', quillonFwdGeo, matGuard)));
    quillonFwdGeo.dispose();

    const finialFwd = makeMesh('quillon_finial_fwd', finialGeo, matGuard);
    finialFwd.position.set(0, guardY + 0.038 * S, hw - 0.004 * S);
    finialFwd.rotation.set(Math.PI * 0.42, 0, 0);
    animGroup.add(finialFwd);

    const quillonRearPts = [
        [0, guardY - 0.004 * S, -0.022 * S],
        [0, guardY - 0.016 * S, -hw * 0.52],
        [0, guardY - 0.044 * S, -hw]
    ];
    const quillonRearGeo = bakeConvexEdgeHighlight(makeTaperedTube(quillonRearPts, [L.rBarMain * 1.25, L.rBarMain * 1.0, L.rBarMain * 0.9], lodSeg(14, 10), lodSeg(10, 8)));
    animGroup.add(markNamedPart(makeMesh('quillon_rear', quillonRearGeo, matGuard)));
    quillonRearGeo.dispose();

    const finialRear = makeMesh('quillon_finial_rear', finialGeo, matGuard);
    finialRear.position.set(0, guardY - 0.042 * S, -hw + 0.004 * S);
    finialRear.rotation.set(-Math.PI * 0.42, 0, 0);
    animGroup.add(finialRear);
    finialGeo.dispose();

    for (const sz of [-1, 1]) {
        const pasPts = [
            [0, guardY + 0.010 * S, sz * 0.036 * S],
            [0, guardY + 0.056 * S, sz * 0.074 * S],
            [0, guardY + 0.098 * S, sz * 0.034 * S]
        ];
        const pasGeo = bakeConvexEdgeHighlight(makeTaperedTube(pasPts, [L.rBarSub * 1.15, L.rBarSub, L.rBarSub * 1.05], lodSeg(14, 10), lodSeg(8, 6)));
        animGroup.add(makeMesh(`pas_dane_${sz > 0 ? 'f' : 'b'}`, pasGeo, matGuard));
        pasGeo.dispose();
    }

    const knuckleBowPts = [
        [0, guardY + 0.010 * S, hw * 0.42],
        [0, guardY - 0.026 * S, L.bowZ],
        [0, 0.0, L.bowZ * 1.06],
        [0, pommelTopY + 0.032 * S, L.bowZ * 0.80],
        [0, pommelTopY - 0.012 * S, 0.018 * S]
    ];
    const knuckleBowGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        knuckleBowPts,
        [L.rBarMain * 1.1, L.rBarMain * 1.25, L.rBarMain * 1.32, L.rBarMain * 1.1, L.rBarMain * 0.95],
        lodSeg(20, 14), lodSeg(10, 8), { profile: 'd_trim', aspect: 1.18, normalHint: [0, 0, 1] }
    ));
    animGroup.add(markNamedPart(makeMesh('knuckle_bow', knuckleBowGeo, matGuard)));
    knuckleBowGeo.dispose();

    const bossGeo = new THREE.SphereGeometry(L.rBoss, 8, 6);
    const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';

        const mainRingPts = [
            [sx * 0.014 * S, guardY + 0.076 * S, 0.048 * S],
            [sx * L.basketX * 0.92, guardY + 0.044 * S, 0.074 * S],
            [sx * L.basketX * 1.06, guardY - 0.018 * S, 0.062 * S],
            [sx * L.basketX * 0.72, -0.022 * S, 0.088 * S],
            [sx * 0.008 * S, -0.016 * S, L.bowZ * 1.02]
        ];
        const mainRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            mainRingPts,
            [L.rBarSub * 1.05, L.rBarMain, L.rBarMain * 1.12, L.rBarMain, L.rBarSub * 1.05],
            lodSeg(18, 12), lodSeg(8, 6)
        ));
        animGroup.add(markNamedPart(makeMesh(`swept_ring_main_${sideTag}`, mainRingGeo, matGuard)));
        mainRingGeo.dispose();

        const bossMain = makeMesh(`basket_boss_main_${sideTag}`, bossGeo, matBlade);
        bossMain.position.set(sx * L.basketX * 1.05, guardY - 0.018 * S, 0.062 * S);
        animGroup.add(bossMain);

        const forteStud = makeMesh(`forte_stud_${sideTag}`, studGeo, matBlade);
        forteStud.position.set(sx * (L.guardThickX * 0.44), guardY + 0.104 * S, 0);
        animGroup.add(forteStud);

        if (hasFullCage) {
            const midBarPts = [
                [sx * 0.018 * S, guardY + 0.002 * S, -0.024 * S],
                [sx * L.basketX * 0.94, guardY - 0.026 * S, 0.016 * S],
                [sx * L.basketX * 0.80, -0.048 * S, 0.058 * S],
                [sx * 0.008 * S, -0.056 * S, L.bowZ * 0.92]
            ];
            const midBarGeo = bakeConvexEdgeHighlight(makeTaperedTube(midBarPts, [L.rBarSub, L.rBarSub * 1.15, L.rBarSub * 1.1, L.rBarSub], lodSeg(16, 10), lodSeg(8, 6)));
            animGroup.add(makeMesh(`swept_bar_mid_${sideTag}`, midBarGeo, matGuard));
            midBarGeo.dispose();

            const lowBarPts = [
                [sx * 0.012 * S, guardY - 0.014 * S, -hw * 0.48],
                [sx * L.basketX * 0.78, -0.012 * S, -0.042 * S],
                [sx * L.basketX * 0.56, pommelTopY + 0.046 * S, -0.026 * S],
                [sx * 0.012 * S, pommelTopY + 0.004 * S, -0.014 * S]
            ];
            const lowBarGeo = bakeConvexEdgeHighlight(makeTaperedTube(lowBarPts, [L.rBarSub, L.rBarSub * 1.05, L.rBarSub * 1.0, L.rBarSub * 0.9], lodSeg(16, 10), lodSeg(8, 6)));
            animGroup.add(makeMesh(`swept_bar_low_${sideTag}`, lowBarGeo, matGuard));
            lowBarGeo.dispose();

            const portPts = [];
            const portSegs = 12;
            const portCx = sx * L.basketX * 0.96;
            const portCy = guardY - 0.016 * S;
            const portCz = 0.036 * S;
            const rPortY = 0.046 * S;
            const rPortZ = 0.044 * S;
            for (let i = 0; i < portSegs; i++) {
                const a = (i / portSegs) * Math.PI * 2;
                const ca = Math.cos(a);
                const sa = Math.sin(a);
                portPts.push([portCx + sx * (0.008 * S * ca * ca), portCy + sa * rPortY, portCz + ca * rPortZ]);
            }
            const portGeo = bakeConvexEdgeHighlight(makeTaperedTube(portPts, L.rBarSub * 0.92, lodSeg(16, 12), lodSeg(8, 6), { closed: true }));
            animGroup.add(makeMesh(`side_port_ring_${sideTag}`, portGeo, matGuard));
            portGeo.dispose();

            const bossLow = makeMesh(`basket_boss_low_${sideTag}`, bossGeo, matBlade);
            bossLow.position.set(sx * L.basketX * 0.80, -0.048 * S, 0.058 * S);
            animGroup.add(bossLow);
        }

        if (hasFiligree) {
            const shellGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.078 * S, 0.082 * S, 0.010 * S, 2.8, 2.0, { segX: 8, segY: 8, oval: 0.88 }));
            const shellMesh = makeMesh(`filigree_shell_${sideTag}`, shellGeo, matCore);
            shellMesh.position.set(sx * L.basketX * 0.88, guardY - 0.016 * S, 0.036 * S);
            shellMesh.rotation.set(0, sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, 0);
            animGroup.add(shellMesh);
            shellGeo.dispose();

            const loopPts = [
                [sx * 0.014 * S, guardY + 0.094 * S, 0.014 * S],
                [sx * L.basketX * 0.86, guardY + 0.068 * S, 0.032 * S],
                [sx * L.basketX * 0.96, guardY + 0.024 * S, 0.046 * S]
            ];
            const loopGeo = bakeConvexEdgeHighlight(makeTaperedTube(loopPts, [L.rBarSub * 0.85, L.rBarSub * 0.95, L.rBarSub * 0.85], lodSeg(12, 8), lodSeg(8, 6)));
            animGroup.add(makeMesh(`filigree_loop_${sideTag}`, loopGeo, matGuard));
            loopGeo.dispose();
        }
    }
    bossGeo.dispose();
    studGeo.dispose();

    const crestMat = makeCanvasDecal('mat_rapier_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.72, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.28, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('weapon_ricasso_crest', ricasso, crestMat, [0.056 * S, 0.062 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = guardY + 0.105 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'rapier_blade'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    if (hasFullCage) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, pommelBottomY - 0.014 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelBottomY - 0.020 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.142 * S, -0.016 * S]
        ], [0.014 * S, 0.021 * S, 0.007 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_weapon_hilt',
        type: 'box',
        parentNode: animGroup,
        center: [0, guardY - 0.02 * S, 0.02 * S],
        halfExtents: [L.basketX * 1.08, 0.14 * S, Math.max(hw, L.bowZ) * 1.02],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}