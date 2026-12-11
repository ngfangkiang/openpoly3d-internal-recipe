// Asset: wooden_throwing_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wooden_throwing_knife',
    name: 'Wooden Throwing Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'throwable_training', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'throwing_knife', 'kunai', 'wood', 'ranger', 'dojo', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak', options: ['oak', 'walnut', 'bamboo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        hasGuardWings: { type: 'boolean', group: 'structure', default: true },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Dojo Kunai', values: { woodFinish: 'oak', accentColor: '', bladeLength: 0.28, hasGuardWings: true, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Practice Blade', values: { woodFinish: 'oak', accentColor: '', bladeLength: 0.22, hasGuardWings: false, hasPommelTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Walnut Master Knife', values: { woodFinish: 'walnut', accentColor: '', bladeLength: 0.36, hasGuardWings: true, hasPommelTassel: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spirit-Ward Night Knife', values: { woodFinish: 'walnut', accentColor: '#00E5FF', bladeLength: 0.30, hasGuardWings: true, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bamboo Wingless Kunai', values: { woodFinish: 'bamboo', accentColor: '#6BFF8E', bladeLength: 0.26, hasGuardWings: false, hasPommelTassel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['throwing_knife_bandolier', 'wooden_practice_target', 'bamboo_training_katana', 'ninja_smoke_bomb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeDiamondBlade, makeBeveledExtrude,
        makeLatheProfile, makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak', 'walnut', 'bamboo'], 'oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.22, 0.36, 0.28);
    const hasGuardWings = options.hasGuardWings !== undefined ? Boolean(options.hasGuardWings) : true;
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, bladeLength, hasGuardWings, hasPommelTassel, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        oak: { wood: '#A67446', woodDark: '#6A4424', grip: '#4E3320', brass: '#D4A24C', tassel: '#C93B4B', glow: '#FF9E2C' },
        walnut: { wood: '#7B5135', woodDark: '#482B19', grip: '#392417', brass: '#C89B4B', tassel: '#2F6FD6', glow: '#00E5FF' },
        bamboo: { wood: '#C9A462', woodDark: '#866530', grip: '#583C22', brass: '#D8A954', tassel: '#3B8C5A', glow: '#6BFF8E' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.148 * S,
        rGrip: 0.017 * S,
        rCollar: 0.024 * S,
        collarH: 0.030 * S,
        tangThickX: 0.032 * S,
        tangH: 0.052 * S,
        tangW: 0.068 * S,
        guardW: 0.136 * S,
        guardThickX: 0.034 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.068 * S,
        bladeWShoulder: 0.086 * S,
        bladeThickX: 0.028 * S,
        rPommelRing: 0.024 * S,
        rPommelTube: 0.0075 * S,
        rRivet: 0.0055 * S,
        rPin: 0.0065 * S
    });

    const matWood = makeMat('mat_knife_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_knife_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matGrip = makeMat('mat_knife_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_knife_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTassel = makeMat('mat_knife_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_knife_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knife_wood) matByName.mat_knife_wood.color.set(p.wood);
        if (matByName.mat_knife_wood_dark) matByName.mat_knife_wood_dark.color.set(p.woodDark);
        if (matByName.mat_knife_grip) matByName.mat_knife_grip.color.set(p.grip);
        if (matByName.mat_knife_brass) matByName.mat_knife_brass.color.set(p.brass);
        if (matByName.mat_knife_tassel) matByName.mat_knife_tassel.color.set(p.tassel);
        if (matByName.mat_knife_gem) {
            matByName.mat_knife_gem.color.set(g);
            setDayEmissive(matByName.mat_knife_gem, g, 0.28);
            setNightEmissive(matByName.mat_knife_gem, g, 1.45);
        }
    });

    const gripHalf = L.gripLen * 0.5;
    const handleGeo = makeLatheProfile([
        [0, -gripHalf],
        [L.rGrip * 0.92, -gripHalf],
        [L.rGrip * 1.02, -gripHalf * 0.65],
        [L.rGrip * 1.14, 0],
        [L.rGrip * 1.04, gripHalf * 0.65],
        [L.rGrip * 0.96, gripHalf],
        [0, gripHalf]
    ], 14, [0.84, 1.0, 1.16]);
    const handleMesh = markNamedPart(makeMesh('knife_handle_core', handleGeo, matWoodDark));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (y) => {
            const u = y / gripHalf;
            return L.rGrip * (1.14 - 0.14 * u * u) * 1.04;
        },
        -gripHalf * 0.80,
        gripHalf * 0.80,
        { turns: 5.5, samples: 64, thickness: 0.0045 * S, width: 0.015 * S, embed: 0.0018 * S, profile: 'strap' }
    );
    const wrapMesh = markNamedPart(makeMesh('knife_grip_wrap', wrapGeo, matGrip));
    wrapMesh.scale.set(0.86, 1.0, 1.14);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const menukiGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.026 * S, 0.014 * S, 0.0035 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const menuki = makeMesh(`knife_grip_menuki_${sx > 0 ? 'l' : 'r'}`, menukiGeo, matBrass);
        menuki.position.set(sx * (L.rGrip * 0.92), 0.004 * S, 0);
        animGroup.add(menuki);
    }
    menukiGeo.dispose();

    const pommelTopY = -gripHalf + 0.008 * S;
    const pommelBotY = -gripHalf - 0.022 * S;
    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, pommelBotY],
        [L.rGrip * 0.78, pommelBotY],
        [L.rGrip * 1.18, pommelBotY + 0.012 * S],
        [L.rGrip * 1.14, pommelTopY],
        [0, pommelTopY]
    ], 14, [0.90, 1.0, 1.16]));
    const pommelCap = markNamedPart(makeMesh('knife_pommel_cap', pommelCapGeo, matBrass));
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const pommelCollarGeo = makeLatheProfile([
        [0, pommelBotY - 0.016 * S],
        [L.rGrip * 0.56, pommelBotY - 0.016 * S],
        [L.rGrip * 0.68, pommelBotY + 0.006 * S],
        [0, pommelBotY + 0.006 * S]
    ], 12);
    const pommelCollar = makeMesh('knife_pommel_collar', pommelCollarGeo, matWoodDark);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const ringCenterY = pommelBotY - 0.008 * S - L.rPommelRing;
    const pommelRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rPommelRing, L.rPommelTube, 10, 20));
    const pommelRing = markNamedPart(makeMesh('knife_pommel_ring', pommelRingGeo, matBrass));
    pommelRing.rotation.y = Math.PI * 0.5;
    pommelRing.position.set(0, ringCenterY, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const pStudGeo = new THREE.SphereGeometry(L.rRivet * 1.08, 8, 6);
    for (const sz of [-1, 1]) {
        const stud = makeMesh(`knife_pommel_stud_${sz > 0 ? 'f' : 'b'}`, pStudGeo, matBrass);
        stud.position.set(0, pommelBotY + 0.010 * S, sz * (L.rGrip * 1.24));
        animGroup.add(stud);
    }
    pStudGeo.dispose();

    const collarY = gripHalf + L.collarH * 0.35;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.collarH * 0.55],
        [L.rGrip * 1.10, -L.collarH * 0.55],
        [L.rCollar * 1.06, -L.collarH * 0.12],
        [L.rCollar * 1.12, L.collarH * 0.25],
        [L.rCollar * 0.96, L.collarH * 0.55],
        [0, L.collarH * 0.55]
    ], 14, [0.88, 1.0, 1.28]));
    const collarMesh = markNamedPart(makeMesh('knife_collar_ferrule', collarGeo, matBrass));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rCollar * 1.02, 0.0042 * S, 8, 18);
    for (const [idx, dy] of [-L.collarH * 0.36, L.collarH * 0.36].entries()) {
        const band = makeMesh(`knife_collar_band_${idx === 0 ? 'lower' : 'upper'}`, bandGeo, matWoodDark);
        band.rotation.x = Math.PI * 0.5;
        band.scale.set(0.88, 1.28, 1.0);
        band.position.set(0, collarY + dy, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tangThickX * 0.78, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const lug = makeMesh(`bolster_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matWoodDark);
        lug.position.set(0, collarY + 0.004 * S, sz * (L.rCollar * 1.22));
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rCollar * 0.88), collarY + 0.002 * S, sz * (L.rCollar * 0.82));
            animGroup.add(riv);
        }
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, collarY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    const gemMesh = makeMesh('knife_spirit_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1.55, 1.0, 0.92);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.0115 * S, 0.0032 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`knife_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.rCollar * 0.92), collarY, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    if (hasGuardWings) {
        const hw = L.guardW * 0.5;
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-hw, 0.014 * S], [-hw * 0.64, -0.012 * S], [0, -0.016 * S],
            [hw * 0.64, -0.012 * S], [hw, 0.014 * S], [hw * 0.82, 0.028 * S],
            [hw * 0.30, 0.018 * S], [0, 0.026 * S], [-hw * 0.30, 0.018 * S], [-hw * 0.82, 0.028 * S]
        ], L.guardThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        const wingGuard = markNamedPart(makeMesh('knife_wing_guard', wingGeo, matWoodDark));
        wingGuard.position.set(0, collarY + 0.014 * S, 0);
        animGroup.add(wingGuard);
        wingGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.022 * S, 0.020 * S, 0.006 * S, 2, 2.4));
        for (const sz of [-1, 1]) {
            const cap = makeMesh(`guard_stud_${sz > 0 ? 'f' : 'b'}`, capGeo, matBrass);
            cap.position.set(0, collarY + 0.026 * S, sz * (hw - 0.006 * S));
            animGroup.add(cap);
            for (const sx of [-1, 1]) {
                const griv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                griv.position.set(sx * (L.guardThickX * 0.50), collarY + 0.016 * S, sz * (hw * 0.56));
                animGroup.add(griv);
            }
        }
        capGeo.dispose();
    }
    rivetGeo.dispose();

    const tangY = collarY + L.collarH * 0.55 + L.tangH * 0.36;
    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tangThickX, L.tangH, L.tangW, 0.007 * S, 2, 2.45));
    const tangCore = markNamedPart(makeMesh('knife_tang_core', tangGeo, matWoodDark));
    tangCore.position.set(0, tangY, 0);
    animGroup.add(tangCore);
    tangGeo.dispose();

    const dojoSealMat = makeCanvasDecal('mat_knife_dojo_seal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.woodDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.28, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.wood;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.26, h * 0.50);
        ctx2d.lineTo(w * 0.74, h * 0.50);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('knife_dojo_stamp_l', tangCore, dojoSealMat, [0.032 * S, 0.032 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('knife_dojo_stamp_r', tangCore, dojoSealMat, [0.032 * S, 0.032 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bladeBaseY = tangY + L.tangH * 0.34;
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.34), 0.16);
    const bladeMesh = markNamedPart(makeMesh('knife_wood_blade', bladeGeo, matWood));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.bladeLen * 0.24, 0.022 * S, 0.003 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`knife_spine_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matWoodDark);
        rib.position.set(sx * (L.bladeThickX * 0.36), bladeBaseY + L.bladeLen * 0.10, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const fullerH = L.bladeLen * 0.42;
    const fullerY = bladeBaseY + L.bladeLen * 0.44;
    for (const sx of [-1, 1]) {
        const fullerGeo = makeRecessedPanel(0.007 * S, fullerH, 0.018 * S, 0.0032 * S, 0.003 * S, 0.0012 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const fuller = makeMesh(`knife_blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matWoodDark);
        fuller.position.set(sx * (L.bladeThickX * 0.42), fullerY, 0);
        animGroup.add(fuller);
        fullerGeo.dispose();
    }

    const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.bladeThickX * 0.96, 10);
    for (const [idx, yFrac] of [0.22, 0.34].entries()) {
        const pin = makeMesh(`knife_balance_pin_${idx + 1}`, pinGeo, matBrass);
        pin.rotation.z = Math.PI * 0.5;
        pin.position.set(0, bladeBaseY + L.bladeLen * yFrac, 0);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    if (hasPommelTassel) {
        const knotY = ringCenterY - L.rPommelRing - L.rPommelTube * 0.55;
        const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.018 * S, 0.006 * S, 2, 2.4));
        const knot = makeMesh('knife_tassel_knot', knotGeo, matTassel);
        knot.position.set(0, knotY, 0);
        animGroup.add(knot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, knotY - 0.006 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('knife_tassel_ribbon', [
            [0, 0, 0], [0.006 * S, -0.056 * S, -0.010 * S], [0.012 * S, -0.118 * S, -0.018 * S]
        ], [0.011 * S, 0.018 * S, 0.006 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_knife_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}