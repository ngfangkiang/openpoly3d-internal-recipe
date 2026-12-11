// Asset: curved_cavalry_sabre | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Vinyl-Hero Cavalry Sabre: Tang/Spine, Curved Yelman Blade, 3-Bar Basket Guard, Leather Grip, Portepee Knot

export const meta = {
    id: 'curved_cavalry_sabre',
    name: 'Curved Cavalry Sabre',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'curved_slash', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'sabre', 'cavalry', 'hussar', 'knight', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.68, max: 1.04, step: 0.06 },
        bladeCurve: { type: 'number', group: 'proportion', default: 0.11, min: 0.05, max: 0.17, step: 0.02 },
        guardStyle: { type: 'select', group: 'structure', default: 'cavalry_basket', options: ['light_knuckle', 'cavalry_basket', 'hussar_ceremonial'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Dragoon Sabre', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, bladeCurve: 0.11, guardStyle: 'cavalry_basket', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Light Sabre', values: { rarity: 'rare', accentColor: '', bladeLength: 0.68, bladeCurve: 0.06, guardStyle: 'light_knuckle', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Hussar Sabre', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.04, bladeCurve: 0.16, guardStyle: 'hussar_ceremonial', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Lancer Sabre', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.92, bladeCurve: 0.12, guardStyle: 'cavalry_basket', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Cuirassier Cutlass', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.78, bladeCurve: 0.15, guardStyle: 'hussar_ceremonial', nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['royal_cavalry_warhorse', 'dragoon_officer_helmet', 'cavalry_buckler_shield', 'hussar_plume_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 1.04, 0.86);
    const bladeCurve = clamp(options.bladeCurve, 0.05, 0.17, 0.11);
    const guardStyle = pick(options.guardStyle, ['light_knuckle', 'cavalry_basket', 'hussar_ceremonial'], 'cavalry_basket');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, bladeCurve, guardStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C6D2DE', guard: '#9AA6B4', core: '#323842', grip: '#4D3322', knot: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#BCC8DC', guard: '#B488D8', core: '#262936', grip: '#3C273A', knot: '#9B5DE5', glow: '#A371F7' },
        legendary: { blade: '#DCE5EE', guard: '#D4A24C', core: '#2E343E', grip: '#5A3A22', knot: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasBasket = guardStyle === 'cavalry_basket' || guardStyle === 'hussar_ceremonial';
    const isCeremonial = guardStyle === 'hussar_ceremonial';
    const hasSwordKnot = guardStyle !== 'light_knuckle';

    const L = strictLayout({
        S,
        gripLen: 0.21 * S,
        rGrip: 0.023 * S,
        guardThickX: (hasBasket ? 0.106 : 0.082) * S,
        guardFrontZ: 0.122 * S,
        guardRearZ: 0.102 * S,
        ricassoThickX: 0.056 * S,
        bladeLen: bladeLength * S,
        bladeCurveM: bladeCurve * S,
        bladeWBase: 0.098 * S,
        bladeThickX: 0.026 * S,
        rRivet: 0.0095 * S,
        rGem: 0.024 * S
    });

    const matBlade = makeMat('mat_sabre_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGuard = makeMat('mat_sabre_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_sabre_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_sabre_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matKnot = makeMat('mat_sabre_knot', 'cloth_accent', {
        color: pal.knot, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_sabre_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sabre_blade) matByName.mat_sabre_blade.color.set(p.blade);
        if (matByName.mat_sabre_guard) matByName.mat_sabre_guard.color.set(p.guard);
        if (matByName.mat_sabre_core) matByName.mat_sabre_core.color.set(p.core);
        if (matByName.mat_sabre_grip) matByName.mat_sabre_grip.color.set(p.grip);
        if (matByName.mat_sabre_knot) matByName.mat_sabre_knot.color.set(p.knot);
        if (matByName.mat_sabre_gem) {
            matByName.mat_sabre_gem.color.set(g);
            setDayEmissive(matByName.mat_sabre_gem, g, 0.35);
            setNightEmissive(matByName.mat_sabre_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'sabre_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.014 * S;

    const backstrapGeo = makeTaperedTube([
        [0, guardY + 0.004 * S, -0.022 * S],
        [0, 0.02 * S, -0.028 * S],
        [0, gripRes.pommelBottomY + 0.055 * S, -0.026 * S],
        [0, gripRes.pommelBottomY + 0.018 * S, -0.008 * S]
    ], [0.016 * S, 0.018 * S, 0.017 * S, 0.015 * S], 12, 8, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, -1] });
    animGroup.add(markNamedPart(makeMesh('sabre_backstrap', backstrapGeo, matGuard)));
    backstrapGeo.dispose();

    const pommelHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.068 * S, 0.014 * S, 2, 2.5));
    const pommelHood = markNamedPart(makeMesh('sabre_pommel_hood', pommelHoodGeo, matGuard));
    pommelHood.position.set(0, gripRes.pommelBottomY + 0.020 * S, -0.006 * S);
    animGroup.add(pommelHood);
    pommelHoodGeo.dispose();

    const guardShellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.guardRearZ, 0.006 * S],
        [-L.guardRearZ * 0.78, -0.026 * S],
        [-0.025 * S, -0.024 * S],
        [0.045 * S, -0.028 * S],
        [L.guardFrontZ, -0.012 * S],
        [L.guardFrontZ * 0.96, 0.022 * S],
        [0.052 * S, 0.028 * S],
        [0, 0.036 * S],
        [-0.055 * S, 0.026 * S],
        [-L.guardRearZ * 0.88, 0.032 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardShell = markNamedPart(makeMesh('sabre_guard_shell', guardShellGeo, matGuard));
    guardShell.position.set(0, guardY, 0);
    animGroup.add(guardShell);
    guardShellGeo.dispose();

    const quillonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.036 * S, 0.012 * S, 2, 2.4));
    const quillon = makeMesh('sabre_quillon_finial', quillonGeo, matCore);
    quillon.position.set(0, guardY - 0.010 * S, -L.guardRearZ - 0.006 * S);
    animGroup.add(quillon);
    quillonGeo.dispose();

    const knuckleBowGeo = makeTaperedTube([
        [0, guardY + 0.004 * S, L.guardFrontZ * 0.84],
        [0, guardY - 0.042 * S, L.guardFrontZ * 0.98],
        [0, -0.010 * S, L.guardFrontZ * 0.88],
        [0, gripRes.pommelBottomY + 0.068 * S, 0.072 * S],
        [0, gripRes.pommelBottomY + 0.022 * S, 0.010 * S]
    ], [0.018 * S, 0.019 * S, 0.017 * S, 0.015 * S, 0.014 * S], 18, 10, {
        profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh('sabre_knuckle_bow', knuckleBowGeo, matGuard)));
    knuckleBowGeo.dispose();

    if (hasBasket) {
        const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.046 * S, 0.118 * S, 0.008 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const barGeo = makeTaperedTube([
                [sx * (L.guardThickX * 0.44), guardY + 0.002 * S, 0.046 * S],
                [sx * (0.068 * S), guardY - 0.048 * S, 0.076 * S],
                [sx * (0.052 * S), -0.022 * S, 0.088 * S],
                [sx * (0.010 * S), gripRes.pommelBottomY + 0.072 * S, 0.072 * S]
            ], [0.012 * S, 0.013 * S, 0.011 * S, 0.010 * S], 14, 8, { profile: 'round' });
            animGroup.add(makeMesh(`sabre_basket_bar_${tag}`, barGeo, matGuard));
            barGeo.dispose();

            const flange = makeMesh(`sabre_guard_flange_${tag}`, flangeGeo, matCore);
            flange.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, 0.012 * S);
            animGroup.add(flange);

            if (isCeremonial) {
                const innerBarGeo = makeTaperedTube([
                    [sx * (L.guardThickX * 0.40), guardY - 0.004 * S, -0.016 * S],
                    [sx * (0.060 * S), guardY - 0.056 * S, 0.024 * S],
                    [sx * (0.044 * S), gripRes.pommelBottomY + 0.082 * S, 0.052 * S],
                    [sx * (0.008 * S), gripRes.pommelBottomY + 0.046 * S, 0.048 * S]
                ], [0.010 * S, 0.011 * S, 0.010 * S, 0.009 * S], 14, 8, { profile: 'round' });
                animGroup.add(makeMesh(`sabre_basket_inner_${tag}`, innerBarGeo, matGuard));
                innerBarGeo.dispose();
            }
        }
        flangeGeo.dispose();
    }

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoThickX, 0.096 * S, L.bladeWBase * 1.18, 0.012 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('sabre_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.056 * S, 0.002 * S);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.042 * S, 0.005 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const langet = makeMesh(`sabre_langet_${tag}`, langetGeo, matGuard);
        langet.position.set(sx * (L.ricassoThickX * 0.48), guardY - 0.014 * S, 0.002 * S);
        animGroup.add(langet);

        for (const sz of [-1, 1]) {
            const riv = makeMesh(`sabre_guard_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.52), guardY + 0.006 * S, sz * 0.048 * S);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_sabre_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.78);
        ctx2d.quadraticCurveTo(w * 0.50, h * 0.45, w * 0.80, h * 0.22);
        ctx2d.moveTo(w * 0.78, h * 0.78);
        ctx2d.quadraticCurveTo(w * 0.50, h * 0.45, w * 0.20, h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.guard;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('sabre_ricasso_crest', ricasso, crestMat, [0.068 * S, 0.068 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.048 * S, 0.028 * S, 0.010 * S, 2, 2.5));
    const coreBezel = makeMesh('sabre_core_bezel', bezelGeo, matCore);
    coreBezel.position.set(0, guardY + 0.002 * S, L.guardFrontZ * 0.96);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.002 * S, L.guardFrontZ * 1.04], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('sabre_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeBaseY = guardY + 0.066 * S;
    const evalCenterU = (t) => -L.bladeCurveM * Math.pow(t, 1.78);
    const evalHalfW = (t) => {
        if (t < 0.68) return L.bladeWBase * (0.50 - 0.05 * t);
        if (t < 0.80) return L.bladeWBase * (0.466 + 0.085 * ((t - 0.68) / 0.12));
        return L.bladeWBase * 0.551 * (1 - ((t - 0.80) / 0.20) * 0.82);
    };

    const frontEdgeSamples = [0.0, 0.14, 0.28, 0.42, 0.56, 0.70, 0.80, 0.89, 0.96];
    const backSpineSamples = [0.92, 0.80, 0.68, 0.52, 0.34, 0.16, 0.0];
    const tipU = evalCenterU(1.0) - L.bladeWBase * 0.14;
    const bladePts = [];
    for (const t of frontEdgeSamples) {
        bladePts.push([evalCenterU(t) + evalHalfW(t), t * L.bladeLen]);
    }
    bladePts.push([tipU, L.bladeLen]);
    for (const t of backSpineSamples) {
        const backOffset = t > 0.80 ? evalHalfW(t) * 0.62 : evalHalfW(t);
        bladePts.push([evalCenterU(t) - backOffset, t * L.bladeLen]);
    }

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('sabre_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spinePts = [];
    const spineRadii = [];
    for (let i = 0; i <= 7; i++) {
        const t = (i / 7) * 0.72;
        spinePts.push([0, bladeBaseY + t * L.bladeLen, evalCenterU(t) - evalHalfW(t) + 0.009 * S]);
        spineRadii.push((0.018 - 0.009 * (i / 7)) * S);
    }
    const spineGeo = makeTaperedTube(spinePts, spineRadii, 18, 8, { profile: 'd_trim', aspect: 0.85, normalHint: [0, 0, -1] });
    animGroup.add(markNamedPart(makeMesh('sabre_blade_spine', spineGeo, matCore)));
    spineGeo.dispose();

    const forteCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX + 0.028 * S, 0.036 * S, L.bladeWBase * 1.08, 0.008 * S, 2, 2.4));
    const forteCollar = makeMesh('sabre_forte_collar', forteCollarGeo, matGuard);
    forteCollar.position.set(0, bladeBaseY + 0.038 * S, evalCenterU(0.04));
    animGroup.add(forteCollar);
    forteCollarGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fullerPts = [];
        for (let i = 0; i <= 6; i++) {
            const t = 0.08 + (i / 6) * 0.58;
            fullerPts.push([sx * (L.bladeThickX * 0.5 + 0.008 * S), bladeBaseY + t * L.bladeLen, evalCenterU(t) - 0.010 * S]);
        }
        const fullerGeo = makeTaperedTube(fullerPts, [0.007 * S, 0.0075 * S, 0.007 * S, 0.0065 * S, 0.0055 * S, 0.0045 * S, 0.0035 * S], 16, 6, {
            profile: 'd_trim', aspect: 0.7, normalHint: [sx, 0, 0]
        });
        animGroup.add(makeMesh(`sabre_fuller_ridge_${tag}`, fullerGeo, matCore));
        fullerGeo.dispose();

        if (isCeremonial || roleProfile.enableEnergyCore) {
            const inlayCount = isCeremonial ? 3 : 2;
            const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.022 * S, 0.018 * S, 0.004 * S, 2, 2.3));
            for (let k = 0; k < inlayCount; k++) {
                const tk = 0.14 + k * 0.085;
                const inlay = makeMesh(`sabre_forte_inlay_${tag}_${k + 1}`, inlayGeo, k === 0 ? matGem : matGuard);
                inlay.position.set(sx * (L.bladeThickX * 0.5 + 0.011 * S), bladeBaseY + tk * L.bladeLen, evalCenterU(tk) + 0.006 * S);
                animGroup.add(inlay);
            }
            inlayGeo.dispose();
        }
    }

    if (hasSwordKnot) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('sabre_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const knotCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.007 * S, 2, 2.4));
        const knotCollar = makeMesh('sabre_knot_collar', knotCollarGeo, matGuard);
        knotCollar.position.set(0, -0.012 * S, 0);
        tasselPivot.add(knotCollar);
        knotCollarGeo.dispose();

        const tassel = makeSkinnedTube('sabre_sword_knot', [
            [0, 0, 0], [0.006 * S, -0.068 * S, -0.012 * S], [0.012 * S, -0.138 * S, -0.018 * S]
        ], [0.014 * S, 0.022 * S, 0.010 * S], matKnot, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, tipU], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}