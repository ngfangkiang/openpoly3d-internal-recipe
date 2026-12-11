// Asset: balisong_butterfly_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi articulated balisong with dual X-hinge channel handles, T-latch, and swappable blade profiles.
export const meta = {
    id: 'balisong_butterfly_knife',
    name: 'Balisong Butterfly Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'articulated_handles', 'folding_latch'],
    sceneTags: ['weapon', 'dagger', 'knife', 'balisong', 'butterfly_knife', 'assassin', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        bladeLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        handleSpread: { type: 'number', group: 'proportion', default: 0.14, min: 0.0, max: 0.75, step: 0.05 },
        bladeStyle: { type: 'select', group: 'structure', default: 'clip_point', options: ['clip_point', 'tanto_recurve', 'trainer_vented'] },
        hasLatchTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Phantom Clip-Point', values: { rarity: 'epic', bladeLength: 0.30, handleSpread: 0.14, bladeStyle: 'clip_point', hasLatchTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Vented Flip Trainer', values: { rarity: 'rare', bladeLength: 0.24, handleSpread: 0.0, bladeStyle: 'trainer_vented', hasLatchTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Gilded Recurve Tanto', values: { rarity: 'legendary', bladeLength: 0.38, handleSpread: 0.28, bladeStyle: 'tanto_recurve', hasLatchTassel: true, nightMode: false, scale: 1.16 } },
        night_or_state: { label: 'Neon Night-Edge', values: { rarity: 'epic', bladeLength: 0.32, handleSpread: 0.20, bladeStyle: 'clip_point', hasLatchTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mid-Flip Flourish', values: { rarity: 'legendary', bladeLength: 0.28, handleSpread: 0.62, bladeStyle: 'tanto_recurve', hasLatchTassel: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['kunai_throwing_dagger', 'karambit_claw_knife', 'tactical_stealth_hood', 'shadow_assassin_shuriken'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const bladeLength = clamp(options.bladeLength, 0.24, 0.38, 0.30);
    const handleSpread = clamp(options.handleSpread, 0.0, 0.75, 0.14);
    const bladeStyle = pick(options.bladeStyle, ['clip_point', 'tanto_recurve', 'trainer_vented'], 'clip_point');
    const hasLatchTassel = options.hasLatchTassel !== undefined ? Boolean(options.hasLatchTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, bladeLength, handleSpread, bladeStyle, hasLatchTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', bolster: '#7F8FA4', core: '#2E3440', scale: '#3A4656', grip: '#252B33', bite: '#2F6FD6', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { blade: '#BCC6D8', bolster: '#8A73B5', core: '#252632', scale: '#332C42', grip: '#221E2A', bite: '#C93B4B', tassel: '#A371F7', glow: '#FF3B6B' },
        legendary: { blade: '#DCE4EC', bolster: '#D4A24C', core: '#2B2F38', scale: '#3E3630', grip: '#24201E', bite: '#C93B4B', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(options.accentColor, pal.glow);

    const L = strictLayout({
        S,
        handleLen: 0.235 * S,
        handleW: 0.032 * S,
        chanHalfX: 0.010 * S,
        scaleThickX: 0.011 * S,
        panelDepthX: 0.011 * S,
        tangY: 0.118 * S,
        pivotZ: 0.022 * S,
        tangThickX: 0.026 * S,
        ricassoH: 0.044 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.056 * S,
        bladeThickX: 0.018 * S,
        rPivot: 0.0115 * S,
        rScrew: 0.0085 * S,
        rPin: 0.0055 * S,
        rSpacer: 0.0062 * S,
        rRivet: 0.0046 * S,
        rRing: 0.014 * S,
        spreadRad: handleSpread * Math.PI * 0.72
    });

    const matBlade = makeMat('mat_bali_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBolster = makeMat('mat_bali_bolster', 'metal_hardware', { color: pal.bolster, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_bali_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80 });
    const matScale = makeMat('mat_bali_scale', 'primary_surface', { color: pal.scale, roughness: 0.48, metalness: 0.12, microKind: 'carbon_weave' });
    const matGrip = makeMat('mat_bali_grip', 'secondary_trim', { color: pal.grip, roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip' });
    const matBite = makeMat('mat_bali_bite', 'cloth_accent', { color: pal.bite, roughness: 0.42, metalness: 0.16 });
    const matTassel = makeMat('mat_bali_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_bali_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bali_blade) matByName.mat_bali_blade.color.set(p.blade);
        if (matByName.mat_bali_bolster) matByName.mat_bali_bolster.color.set(p.bolster);
        if (matByName.mat_bali_scale) matByName.mat_bali_scale.color.set(p.scale);
        if (matByName.mat_bali_bite) matByName.mat_bali_bite.color.set(p.bite);
        if (matByName.mat_bali_tassel) matByName.mat_bali_tassel.color.set(p.tassel);
        if (matByName.mat_bali_gem) {
            matByName.mat_bali_gem.color.set(g);
            setDayEmissive(matByName.mat_bali_gem, g, 0.35);
            setNightEmissive(matByName.mat_bali_gem, g, 1.45);
        }
    });

    // 1. Tang Block, Pivot Barrels, Zen Pin & Energy Core
    const tangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.pivotZ - 0.016 * S, -0.022 * S],
        [L.pivotZ + 0.016 * S, -0.022 * S],
        [L.pivotZ + 0.020 * S, 0.014 * S],
        [L.bladeWBase * 0.52, 0.032 * S],
        [-L.bladeWBase * 0.46, 0.032 * S],
        [-L.pivotZ - 0.020 * S, 0.014 * S]
    ], L.tangThickX, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const tangMesh = markNamedPart(makeMesh('balisong_tang_block', tangGeo, matCore));
    tangMesh.position.set(0, L.tangY, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tangThickX * 0.94, L.ricassoH, L.bladeWBase * 0.92, 0.006 * S, 2, 2.45));
    const ricassoMesh = markNamedPart(makeMesh('balisong_ricasso_collar', ricassoGeo, matBolster));
    ricassoMesh.position.set(0, L.tangY + 0.026 * S + L.ricassoH * 0.36, 0);
    animGroup.add(ricassoMesh);
    ricassoGeo.dispose();

    const pivotSpanX = (L.chanHalfX + L.scaleThickX) * 2 + 0.008 * S;
    const barrelGeo = makeLatheProfile([
        [0, -pivotSpanX * 0.5], [L.rPivot, -pivotSpanX * 0.5],
        [L.rPivot, pivotSpanX * 0.5], [0, pivotSpanX * 0.5]
    ], 14);
    const screwGeo = makeLatheProfile([
        [0, 0], [L.rScrew, 0], [L.rScrew, 0.004 * S],
        [L.rScrew * 0.72, 0.007 * S], [0, 0.007 * S]
    ], 8);
    for (const [idx, sz] of [-1, 1].entries()) {
        const tag = sz > 0 ? 'bite' : 'safe';
        const barrel = markNamedPart(makeMesh(`pivot_barrel_${tag}`, barrelGeo, matBolster));
        barrel.rotation.z = -Math.PI * 0.5;
        barrel.position.set(0, L.tangY, sz * L.pivotZ);
        animGroup.add(barrel);
        for (const sx of [-1, 1]) {
            const screw = makeMesh(`pivot_screw_${tag}_${sx > 0 ? 'l' : 'r'}_${idx}`, screwGeo, matBlade);
            screw.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            screw.position.set(sx * (pivotSpanX * 0.5 - 0.002 * S), L.tangY, sz * L.pivotZ);
            animGroup.add(screw);
        }
    }
    barrelGeo.dispose();
    screwGeo.dispose();

    const zenPinGeo = makeLatheProfile([
        [0, -L.tangThickX * 0.78], [L.rPin, -L.tangThickX * 0.78],
        [L.rPin, L.tangThickX * 0.78], [0, L.tangThickX * 0.78]
    ], 10);
    const zenPin = makeMesh('balisong_zen_pin', zenPinGeo, matBlade);
    zenPin.rotation.z = -Math.PI * 0.5;
    zenPin.position.set(0, L.tangY + 0.018 * S, 0);
    animGroup.add(zenPin);
    zenPinGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tangY - 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0145 * S, 0)));
    corePivot.add(makeMesh('balisong_tang_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 2. Hero Blade Assembly (+Y Tip, +Z Cutting Edge, X Thickness)
    const bladeBaseY = L.tangY + 0.036 * S;
    const bLen = L.bladeLen;
    const bW = L.bladeWBase;
    let bladePts;
    let bladeHoles = [];

    if (bladeStyle === 'tanto_recurve') {
        bladePts = [
            [-bW * 0.44, 0],
            [bW * 0.48, 0],
            [bW * 0.36, bLen * 0.24],
            [bW * 0.56, bLen * 0.68],
            [bW * 0.08, bLen],
            [-bW * 0.28, bLen * 0.84],
            [-bW * 0.44, bLen * 0.42]
        ];
    } else if (bladeStyle === 'trainer_vented') {
        bladePts = [
            [-bW * 0.44, 0],
            [bW * 0.44, 0],
            [bW * 0.48, bLen * 0.72],
            [bW * 0.26, bLen * 0.96],
            [0, bLen],
            [-bW * 0.26, bLen * 0.96],
            [-bW * 0.48, bLen * 0.72]
        ];
        const holeR = bW * 0.16;
        for (const frac of [0.30, 0.54, 0.76]) {
            const pts = [];
            for (let k = 0; k < 8; k++) {
                const a = (k / 8) * Math.PI * 2;
                pts.push([Math.cos(a) * holeR, bLen * frac + Math.sin(a) * holeR * 1.15]);
            }
            bladeHoles.push(pts);
        }
    } else {
        bladePts = [
            [-bW * 0.44, 0],
            [bW * 0.46, 0],
            [bW * 0.56, bLen * 0.34],
            [bW * 0.50, bLen * 0.68],
            [bW * 0.14, bLen * 0.94],
            [0, bLen],
            [-bW * 0.32, bLen * 0.74],
            [-bW * 0.46, bLen * 0.52],
            [-bW * 0.44, bLen * 0.22]
        ];
    }

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.0055 * S, {
        axis: 'x', cornerRadius: bladeStyle === 'trainer_vented' ? 0.011 * S : 0.006 * S,
        bevelSegments: 2, holes: bladeHoles
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('balisong_hero_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    if (bladeStyle === 'tanto_recurve') {
        const ridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-bW * 0.34, bLen * 0.08],
            [-bW * 0.08, bLen * 0.12],
            [-bW * 0.04, bLen * 0.72],
            [-bW * 0.22, bLen * 0.80],
            [-bW * 0.36, bLen * 0.42]
        ], L.bladeThickX * 1.24, 0.0035 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
        const ridgeMesh = makeMesh('balisong_tanto_ridge', ridgeGeo, matCore);
        ridgeMesh.position.set(0, bladeBaseY, 0);
        animGroup.add(ridgeMesh);
        ridgeGeo.dispose();

        const jimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.92, 0.011 * S, 0.012 * S, 0.003 * S, 2, 2.3));
        for (let j = 0; j < 3; j++) {
            const jimp = makeMesh(`blade_spine_jimp_${j}`, jimpGeo, matBolster);
            jimp.position.set(0, bladeBaseY + bLen * (0.14 + j * 0.075), -bW * 0.45);
            animGroup.add(jimp);
        }
        jimpGeo.dispose();
    } else if (bladeStyle === 'clip_point') {
        const fullerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, bLen * 0.46, 0.011 * S, 0.0035 * S, 2, 2.4));
        const fuller = makeMesh('balisong_blade_fuller', fullerGeo, matCore);
        fuller.position.set(0, bladeBaseY + bLen * 0.38, -bW * 0.14);
        animGroup.add(fuller);
        fullerGeo.dispose();

        if (roleProfile.enableEnergyCore || nightMode) {
            const veinGeo = makeRoundedBox(L.bladeThickX * 1.28, bLen * 0.34, 0.0048 * S, 0.0018 * S, 2, 2.2);
            const vein = makeMesh('balisong_energy_vein', veinGeo, matGem, false);
            vein.position.set(0, bladeBaseY + bLen * 0.38, -bW * 0.14);
            animGroup.add(vein);
            veinGeo.dispose();
        }
    } else {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.22, 0.024 * S, bW * 0.42, 0.007 * S, 2, 2.5));
        const tipCap = makeMesh('balisong_trainer_tip_cap', capGeo, matBite);
        tipCap.position.set(0, bladeBaseY + bLen - 0.012 * S, 0);
        animGroup.add(tipCap);
        capGeo.dispose();
    }

    const markMat = makeCanvasDecal('mat_bali_mark', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.bolster;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.42);
        ctx2d.lineTo(w * 0.22, h * 0.20);
        ctx2d.lineTo(w * 0.30, h * 0.64);
        ctx2d.closePath();
        ctx2d.moveTo(w * 0.5, h * 0.42);
        ctx2d.lineTo(w * 0.78, h * 0.20);
        ctx2d.lineTo(w * 0.70, h * 0.64);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BL-01', w * 0.5, h * 0.84, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.24 });
    mountSurfaceDecal('balisong_maker_mark', ricassoMesh, markMat, [0.028 * S, 0.028 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 3. Articulated Safe (-Z) & Bite (+Z) Channel Handles
    const scaleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.scaleThickX, L.handleLen, L.handleW, 0.005 * S, 2, 2.45));
    const bolsterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox((L.chanHalfX + L.scaleThickX) * 2 - 0.002 * S, 0.034 * S, L.handleW * 1.08, 0.005 * S, 2, 2.45));
    const buttBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox((L.chanHalfX + L.scaleThickX) * 2 - 0.002 * S, 0.032 * S, L.handleW * 1.06, 0.005 * S, 2, 2.45));
    const spacerGeo = makeLatheProfile([
        [0, -L.chanHalfX - 0.004 * S], [L.rSpacer, -L.chanHalfX - 0.004 * S],
        [L.rSpacer, L.chanHalfX + 0.004 * S], [0, L.chanHalfX + 0.004 * S]
    ], 10);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const panelPosGeo = makeRecessedPanel(L.panelDepthX, L.handleLen * 0.58, L.handleW * 0.62, 0.0045 * S, 0.0035 * S, 0.0018 * S, { upAxis: '+x' });
    const panelNegGeo = makeRecessedPanel(L.panelDepthX, L.handleLen * 0.58, L.handleW * 0.62, 0.0045 * S, 0.0035 * S, 0.0018 * S, { upAxis: '-x' });

    const safePivot = markNamedPart(mountPivotAtLocal('safe_handle_pivot', animGroup, [0, L.tangY, -L.pivotZ], {
        role: 'balisong_safe_handle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 175] }
    }));
    const safeOffset = makeOffsetGroup(safePivot, 'safe_handle_offset', { rot: [L.spreadRad, 0, 0] });

    const bitePivot = markNamedPart(mountPivotAtLocal('bite_handle_pivot', animGroup, [0, L.tangY, L.pivotZ], {
        role: 'balisong_bite_handle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-175, 0] }
    }));
    const biteOffset = makeOffsetGroup(bitePivot, 'bite_handle_offset', { rot: [-L.spreadRad, 0, 0] });

    const handleDefs = [
        { tag: 'safe', host: safeOffset, sz: -1 },
        { tag: 'bite', host: biteOffset, sz: 1 }
    ];

    for (const h of handleDefs) {
        const midY = -L.handleLen * 0.5 - 0.006 * S;
        const bolsterCap = markNamedPart(makeMesh(`${h.tag}_handle_bolster`, bolsterCapGeo, matBolster));
        bolsterCap.position.set(0, -0.018 * S, 0);
        h.host.add(bolsterCap);

        const buttBlock = markNamedPart(makeMesh(`${h.tag}_handle_butt`, buttBlockGeo, matBolster));
        buttBlock.position.set(0, -L.handleLen + 0.006 * S, 0);
        h.host.add(buttBlock);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const scaleMesh = makeMesh(`${h.tag}_scale_${sideTag}`, scaleGeo, matScale);
            scaleMesh.position.set(sx * (L.chanHalfX + L.scaleThickX * 0.5), midY, 0);
            h.host.add(scaleMesh);

            const panel = makeMesh(`${h.tag}_grip_panel_${sideTag}`, sx > 0 ? panelPosGeo : panelNegGeo, matGrip);
            panel.position.set(sx * (L.chanHalfX + L.scaleThickX + L.panelDepthX * 0.5 - 0.002 * S), midY, 0);
            h.host.add(panel);

            for (const frac of [0.22, 0.80]) {
                const riv = makeMesh(`${h.tag}_rivet_${sideTag}_${Math.round(frac * 10)}`, rivetGeo, matBlade);
                riv.position.set(sx * (L.chanHalfX + L.scaleThickX + 0.0015 * S), -L.handleLen * frac, 0);
                h.host.add(riv);
            }
        }

        for (const [si, frac] of [0.40, 0.72].entries()) {
            const sp = makeMesh(`${h.tag}_barrel_spacer_${si}`, spacerGeo, matCore);
            sp.rotation.z = -Math.PI * 0.5;
            sp.position.set(0, -L.handleLen * frac, h.sz * (L.handleW * 0.24));
            h.host.add(sp);
        }
    }
    scaleGeo.dispose();
    bolsterCapGeo.dispose();
    buttBlockGeo.dispose();
    spacerGeo.dispose();
    rivetGeo.dispose();
    panelPosGeo.dispose();
    panelNegGeo.dispose();

    const biteBandGeo = bakeConvexEdgeHighlight(makeRoundedBox((L.chanHalfX + L.scaleThickX) * 2 + 0.005 * S, 0.018 * S, L.handleW * 1.14, 0.004 * S, 2, 2.4));
    const biteBand = makeMesh('bite_handle_indicator_band', biteBandGeo, matBite);
    biteBand.position.set(0, -L.handleLen * 0.86, 0);
    biteOffset.add(biteBand);
    biteBandGeo.dispose();

    // 4. Articulated T-Latch & Optional Skinned Assassin Tassel
    const latchPivot = markNamedPart(mountPivotAtLocal('latch_pivot', biteOffset, [0, -L.handleLen - 0.006 * S, 0], {
        role: 'folding_latch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 95] }
    }));
    const latchAngle = handleSpread < 0.05 ? 0.52 : -0.35;
    const latchOffset = makeOffsetGroup(latchPivot, 'latch_offset', { rot: [latchAngle, 0, 0] });

    const latchBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.4));
    const latchBar = markNamedPart(makeMesh('balisong_latch_bar', latchBarGeo, matBolster));
    latchBar.position.set(0, -0.016 * S, 0);
    latchOffset.add(latchBar);
    latchBarGeo.dispose();

    const latchKnobGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.0115 * S, 0.008 * S], [0.008 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);
    const latchKnob = makeMesh('balisong_latch_knob', latchKnobGeo, matCore);
    latchKnob.position.set(0, -0.044 * S, 0);
    latchOffset.add(latchKnob);
    latchKnobGeo.dispose();

    if (hasLatchTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0042 * S, 6, 12);
        const lanyardRing = makeMesh('balisong_lanyard_ring', ringGeo, matBolster);
        lanyardRing.position.set(0, -L.handleLen - 0.012 * S, -0.006 * S);
        safeOffset.add(lanyardRing);
        ringGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
        const bead = makeMesh('balisong_lanyard_bead', beadGeo, matGem, false);
        bead.position.set(0, -L.handleLen - 0.026 * S, -0.008 * S);
        safeOffset.add(bead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', safeOffset, [0, -L.handleLen - 0.028 * S, -0.008 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('balisong_lanyard_tassel', [
            [0, 0, 0], [0.006 * S, -0.058 * S, -0.010 * S], [0.011 * S, -0.118 * S, -0.016 * S]
        ], [0.010 * S, 0.017 * S, 0.005 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.25
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 5. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_balisong_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}