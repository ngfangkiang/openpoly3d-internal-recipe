// Asset: orchestra_conductor_baton | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'orchestra_conductor_baton',
    name: 'Orchestra Conductor Baton',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core', 'conducting_wand'],
    sceneTags: ['baton', 'orchestra', 'conductor', 'music', 'wand', 'maestro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodStyle: { type: 'select', group: 'style', default: 'cork_gold', options: ['cork_gold', 'ebony_silver', 'rosewood_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        batonLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.38, max: 0.60, step: 0.04 },
        hasLyreGuard: { type: 'boolean', group: 'structure', default: true },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Philharmonic Maestro', values: { woodStyle: 'cork_gold', accentColor: '', batonLength: 0.48, hasLyreGuard: true, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Chamber Concert Baton', values: { woodStyle: 'ebony_silver', accentColor: '', batonLength: 0.38, hasLyreGuard: false, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Symphony Scepter', values: { woodStyle: 'rosewood_brass', accentColor: '', batonLength: 0.60, hasLyreGuard: true, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Encore Spotlight Baton', values: { woodStyle: 'ebony_silver', accentColor: '#00E5FF', batonLength: 0.52, hasLyreGuard: true, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Rehearsal Baton', values: { woodStyle: 'rosewood_brass', accentColor: '#FF9E2C', batonLength: 0.44, hasLyreGuard: false, hasPommelTassel: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['concert_music_stand', 'grand_concert_metronome', 'orchestra_violin_bow', 'maestro_sheet_folio'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodStyle = pick(options.woodStyle, ['cork_gold', 'ebony_silver', 'rosewood_brass'], 'cork_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const batonLength = clamp(options.batonLength, 0.38, 0.60, 0.48);
    const hasLyreGuard = options.hasLyreGuard !== undefined ? Boolean(options.hasLyreGuard) : true;
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ woodStyle, accentColor, batonLength, hasLyreGuard, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: hasLyreGuard ? 'legendary' : 'rare'
    });

    const PALETTES = {
        cork_gold: {
            grip: '#C89B6E', gripMicro: 'cork', gripRough: 0.84,
            shaft: '#FFF6E5', metal: '#D4A24C', darkMetal: '#3A414A',
            ribbon: '#C93B4B', glow: '#FF9E2C'
        },
        ebony_silver: {
            grip: '#2E333B', gripMicro: 'wood', gripRough: 0.70,
            shaft: '#EEF5FB', metal: '#B8C4D0', darkMetal: '#262B33',
            ribbon: '#2F6FD6', glow: '#00E5FF'
        },
        rosewood_brass: {
            grip: '#6E4726', gripMicro: 'wood', gripRough: 0.72,
            shaft: '#F5E8D2', metal: '#D4A24C', darkMetal: '#423228',
            ribbon: '#3B8C5A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[woodStyle] || PALETTES.cork_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripHalfLen: 0.068 * S,
        rGripMax: 0.031 * S,
        rGripNeck: 0.016 * S,
        pommelY0: -0.062 * S,
        pommelY1: -0.104 * S,
        pommelFinialY: -0.116 * S,
        guardY: 0.078 * S,
        guardW: (hasLyreGuard ? 0.148 : 0.066) * S,
        guardThickX: 0.044 * S,
        coreY: 0.116 * S,
        shaftCollarY0: 0.138 * S,
        shaftCollarY1: 0.172 * S,
        shaftStartY: 0.162 * S,
        shaftLen: Math.max(0.22, batonLength - 0.16) * S,
        rShaftBase: 0.0135 * S,
        rShaftTip: 0.0052 * S,
        tipBeadLen: 0.026 * S,
        hasLyreGuard,
        hasPommelTassel
    });

    const matGrip = makeMat('mat_baton_grip', 'wood_natural', {
        color: pal.grip, roughness: pal.gripRough, metalness: 0.02, microKind: pal.gripMicro
    });
    const matShaft = makeMat('mat_baton_shaft', 'primary_surface', {
        color: pal.shaft, roughness: 0.42, metalness: 0.06, clearcoat: 0.24, clearcoatRoughness: 0.22
    });
    const matBrass = makeMat('mat_baton_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_baton_dark', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matRibbon = makeMat('mat_baton_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_baton_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodStyle] || PALETTES.cork_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_baton_grip) matByName.mat_baton_grip.color.set(p.grip);
        if (matByName.mat_baton_shaft) matByName.mat_baton_shaft.color.set(p.shaft);
        if (matByName.mat_baton_metal) matByName.mat_baton_metal.color.set(p.metal);
        if (matByName.mat_baton_dark) matByName.mat_baton_dark.color.set(p.darkMetal);
        if (matByName.mat_baton_ribbon) matByName.mat_baton_ribbon.color.set(p.ribbon);
        if (matByName.mat_baton_gem) {
            matByName.mat_baton_gem.color.set(g);
            setDayEmissive(matByName.mat_baton_gem, g, 0.32);
            setNightEmissive(matByName.mat_baton_gem, g, 1.45);
        }
    });

    // 1. Ergonomic Pear-Shaped Grip Handle (centered at [0, 0, 0])
    const gripProfile = [
        [0, -L.gripHalfLen],
        [0.017 * S, -0.066 * S],
        [0.025 * S, -0.048 * S],
        [L.rGripMax, -0.016 * S],
        [0.029 * S, 0.016 * S],
        [0.022 * S, 0.044 * S],
        [L.rGripNeck, 0.066 * S],
        [0, L.gripHalfLen]
    ];
    const gripGeo = makeLatheProfile(gripProfile, 24);
    const gripMesh = markNamedPart(makeMesh('baton_grip_handle', gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const evalGripR = (y) => {
        const u = (y + L.gripHalfLen) / (L.gripHalfLen * 2);
        return (0.017 + 0.0145 * Math.sin(Math.PI * Math.pow(Math.max(0, Math.min(1, u)), 0.85))) * S;
    };
    const spiralGeo = wrapRibbonOnSurface(evalGripR, -0.046 * S, 0.046 * S, {
        turns: 2.5, samples: 48, thickness: 0.0038 * S, width: 0.0085 * S, embed: 0.0014 * S, profile: 'strap'
    });
    const spiralMesh = markNamedPart(makeMesh('baton_grip_inlay_spiral', spiralGeo, matBrass));
    animGroup.add(spiralMesh);
    spiralGeo.dispose();

    // Grip end collars
    const bandBotGeo = makeLatheProfile([
        [0, -0.066 * S], [0.021 * S, -0.066 * S], [0.0235 * S, -0.058 * S],
        [0.0235 * S, -0.052 * S], [0.021 * S, -0.049 * S], [0, -0.049 * S]
    ], 20);
    animGroup.add(makeMesh('baton_grip_band_bot', bandBotGeo, matBrass));
    bandBotGeo.dispose();

    const bandTopGeo = makeLatheProfile([
        [0, 0.050 * S], [0.021 * S, 0.050 * S], [0.024 * S, 0.056 * S],
        [0.024 * S, 0.063 * S], [0.020 * S, 0.068 * S], [0, 0.068 * S]
    ], 20);
    animGroup.add(makeMesh('baton_grip_band_top', bandTopGeo, matBrass));
    bandTopGeo.dispose();

    // 2. Stepped Counterweight Pommel & Finial
    const pommelGeo = makeLatheProfile([
        [0, L.pommelY1],
        [0.015 * S, L.pommelY1 + 0.003 * S],
        [0.026 * S, L.pommelY1 + 0.014 * S],
        [0.028 * S, L.pommelY1 + 0.024 * S],
        [0.020 * S, L.pommelY0 - 0.004 * S],
        [0.022 * S, L.pommelY0],
        [0, L.pommelY0]
    ], 20);
    const pommelMesh = markNamedPart(makeMesh('baton_pommel_cap', pommelGeo, matDarkMetal));
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.14);
    const finialMesh = makeMesh('baton_pommel_finial', finialGeo, matBrass);
    finialMesh.scale.set(1.0, 0.85, 1.0);
    finialMesh.position.set(0, L.pommelFinialY + 0.008 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const stud = makeMesh(`pommel_stud_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
        stud.position.set(0, L.pommelY1 + 0.020 * S, sz * 0.027 * S);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 3. Ferrule Housing, Side Medallion Bezels & Maestro Crest Decals
    const housingGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.guardThickX, 0.038 * S, 0.056 * S, 0.010 * S, 2, 2.45), 0.12
    );
    const housingMesh = markNamedPart(makeMesh('baton_ferrule_housing', housingGeo, matDarkMetal));
    housingMesh.position.set(0, L.guardY, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, L.guardY - 0.022 * S], [0.024 * S, L.guardY - 0.022 * S],
        [0.032 * S, L.guardY - 0.014 * S], [0.032 * S, L.guardY - 0.008 * S],
        [0.024 * S, L.guardY - 0.004 * S], [0, L.guardY - 0.004 * S]
    ], 22);
    animGroup.add(makeMesh('baton_ferrule_flange', flangeGeo, matBrass));
    flangeGeo.dispose();

    const crestMat = makeCanvasDecal('mat_baton_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkMetal;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, w * 0.16, 0.25 * Math.PI, 1.85 * Math.PI);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.46, h * 0.20, w * 0.08, h * 0.56);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.42, h * 0.72, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 28px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MAESTRO', w * 0.5, h * 0.90, w * 0.68);
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34, clipCircle: true });

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.030 * S, 0.030 * S, 0.004 * S, 2, 2.3), 0.12);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const bezel = makeMesh(`baton_bezel_${sideTag}`, bezelGeo, matBrass);
        bezel.position.set(sx * (L.guardThickX * 0.48), L.guardY, 0);
        animGroup.add(bezel);
        mountSurfaceDecal(`baton_crest_decal_${sideTag}`, bezel, crestMat, [0.024 * S, 0.024 * S], {
            face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    bezelGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`ferrule_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.guardThickX * 0.45), L.guardY + 0.012 * S, sz * 0.024 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 4. Twin Harmonic Cradle Arches & Core Pivot Tuning Crystal
    for (const sz of [-1, 1]) {
        const archPts = [
            [0, L.guardY + 0.010 * S, sz * 0.018 * S],
            [0, L.guardY + 0.026 * S, sz * 0.034 * S],
            [0, L.coreY, sz * 0.036 * S],
            [0, L.shaftCollarY0 + 0.008 * S, sz * 0.014 * S]
        ];
        const archGeo = makeTaperedTube(archPts, [0.0068 * S, 0.0058 * S, 0.0054 * S, 0.0062 * S], 14, 10, {
            profile: 'd_trim', normalHint: [0, 0, sz]
        });
        animGroup.add(makeMesh(`baton_cradle_arch_${sz > 0 ? 'f' : 'b'}`, archGeo, matBrass));
        archGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.16);
    const gemMesh = makeMesh('baton_core_gem', gemGeo, matGem, false);
    gemMesh.scale.set(0.76, 1.24, 0.76);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const haloGeo = new THREE.TorusGeometry(0.021 * S, 0.0028 * S, 6, 18);
    const haloMesh = makeMesh('baton_core_ring', haloGeo, matBrass);
    haloMesh.rotation.x = 0.44;
    corePivot.add(haloMesh);
    haloGeo.dispose();

    // 5. Optional Ornate Winged-Lyre Maestro Guard (Structure Knob)
    if (hasLyreGuard) {
        const hw = L.guardW * 0.5;
        const lyreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-hw, 0.014 * S], [-hw * 0.74, -0.014 * S], [-hw * 0.28, -0.018 * S],
            [0, -0.012 * S], [hw * 0.28, -0.018 * S], [hw * 0.74, -0.014 * S],
            [hw, 0.014 * S], [hw * 0.82, 0.032 * S], [hw * 0.42, 0.016 * S],
            [0, 0.022 * S], [-hw * 0.42, 0.016 * S], [-hw * 0.82, 0.032 * S]
        ], L.guardThickX * 0.68, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        const lyreMesh = markNamedPart(makeMesh('baton_lyre_guard', lyreGeo, matBrass));
        lyreMesh.position.set(0, L.guardY + 0.004 * S, 0);
        animGroup.add(lyreMesh);
        lyreGeo.dispose();

        const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.54, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4), 0.12);
        for (const sz of [-1, 1]) {
            const scrollGeo = makeTaperedTube([
                [0, L.guardY + 0.010 * S, sz * (hw * 0.42)],
                [0, L.guardY + 0.034 * S, sz * (hw * 0.88)],
                [0, L.guardY + 0.056 * S, sz * (hw * 0.72)],
                [0, L.guardY + 0.046 * S, sz * (hw * 0.52)]
            ], [0.0056 * S, 0.0050 * S, 0.0044 * S, 0.0036 * S], 14, 8);
            animGroup.add(makeMesh(`baton_lyre_scroll_${sz > 0 ? 'f' : 'b'}`, scrollGeo, matBrass));
            scrollGeo.dispose();

            const tipCap = makeMesh(`baton_lyre_tip_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matDarkMetal);
            tipCap.position.set(0, L.guardY + 0.020 * S, sz * (hw * 0.92));
            animGroup.add(tipCap);

            makeStrutBetween(
                `baton_lyre_string_${sz > 0 ? 'f' : 'b'}`,
                [0, L.guardY + 0.012 * S, sz * (hw * 0.62)],
                [0, L.guardY + 0.048 * S, sz * (hw * 0.62)],
                0.0018 * S, matGem, { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
            );
        }
        tipCapGeo.dispose();
    }

    // 6. Tapered Shaft Base Collar, Main Concert Shaft, Harmonic Nodes & Luminous Tip Bead
    const collarGeo = makeLatheProfile([
        [0, L.shaftCollarY0],
        [0.020 * S, L.shaftCollarY0 + 0.004 * S],
        [0.022 * S, L.shaftCollarY0 + 0.012 * S],
        [0.017 * S, L.shaftCollarY0 + 0.024 * S],
        [L.rShaftBase * 1.12, L.shaftCollarY1],
        [0, L.shaftCollarY1]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('baton_shaft_collar_base', collarGeo, matBrass)));
    collarGeo.dispose();

    const tipBaseY = L.shaftStartY + L.shaftLen;
    const shaftGeo = makeLatheProfile([
        [0, L.shaftStartY],
        [L.rShaftBase, L.shaftStartY],
        [L.rShaftBase * 0.84, L.shaftStartY + L.shaftLen * 0.25],
        [L.rShaftBase * 0.66, L.shaftStartY + L.shaftLen * 0.55],
        [L.rShaftBase * 0.50, L.shaftStartY + L.shaftLen * 0.82],
        [L.rShaftTip, tipBaseY],
        [0, tipBaseY]
    ], 18);
    const shaftMesh = markNamedPart(makeMesh('baton_shaft_main', shaftGeo, matShaft));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const nodeFracs = [0.22, 0.52, 0.80];
    for (let i = 0; i < nodeFracs.length; i++) {
        const f = nodeFracs[i];
        const ny = L.shaftStartY + L.shaftLen * f;
        const rLocal = (L.rShaftBase * (1 - f) + L.rShaftTip * f) + 0.0032 * S;
        const nodeGeo = makeLatheProfile([
            [0, ny - 0.006 * S], [rLocal * 0.92, ny - 0.006 * S],
            [rLocal, ny], [rLocal * 0.92, ny + 0.006 * S], [0, ny + 0.006 * S]
        ], 16);
        animGroup.add(makeMesh(`baton_shaft_node_${i + 1}`, nodeGeo, i === 1 && roleProfile.enableEnergyCore ? matDarkMetal : matBrass));
        nodeGeo.dispose();
    }

    const tipCollarGeo = makeLatheProfile([
        [0, tipBaseY - 0.008 * S], [L.rShaftTip * 1.45, tipBaseY - 0.006 * S],
        [L.rShaftTip * 1.55, tipBaseY], [L.rShaftTip * 1.25, tipBaseY + 0.005 * S],
        [0, tipBaseY + 0.005 * S]
    ], 16);
    animGroup.add(makeMesh('baton_tip_ferrule', tipCollarGeo, matBrass));
    tipCollarGeo.dispose();

    const tipTopY = tipBaseY + L.tipBeadLen;
    const tipBeadGeo = makeLatheProfile([
        [0, tipBaseY + 0.002 * S],
        [L.rShaftTip * 1.35, tipBaseY + 0.006 * S],
        [L.rShaftTip * 1.85, tipBaseY + 0.014 * S],
        [L.rShaftTip * 1.15, tipBaseY + 0.022 * S],
        [0, tipTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('baton_tip_bead', tipBeadGeo, matGem, false)));
    tipBeadGeo.dispose();

    // 7. Optional Silk Pommel Tassel (Structure Knob + Skinned Ribbon Chain)
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.0042 * S, 6, 14);
        const pommelRing = makeMesh('baton_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, L.pommelFinialY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = makeLatheProfile([
            [0, L.pommelFinialY - 0.028 * S], [0.009 * S, L.pommelFinialY - 0.024 * S],
            [0.010 * S, L.pommelFinialY - 0.016 * S], [0, L.pommelFinialY - 0.013 * S]
        ], 12);
        animGroup.add(makeMesh('baton_tassel_knot', knotGeo, matBrass));
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelFinialY - 0.022 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('baton_tassel_ribbon', [
            [0, 0, 0], [0.006 * S, -0.056 * S, -0.008 * S], [0.011 * S, -0.118 * S, -0.014 * S]
        ], [0.011 * S, 0.017 * S, 0.006 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_baton_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}