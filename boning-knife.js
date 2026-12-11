// Asset: boning_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi artisan boning knife with full-tang scales, upswept curved blade, forged bolster & optional butcher guard/lanyard.
// Rig: handheld_showcase | Pivot: grip-center [0,0,0] | Blade Tip: +Y | Cutting Edge: +Z

export const meta = {
    id: 'boning_knife',
    name: 'Artisan Boning Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'culinary_tool', 'precision_blade'],
    sceneTags: ['weapon', 'knife', 'boning_knife', 'dagger', 'culinary', 'butcher', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'damascus_walnut', options: ['damascus_walnut', 'stainless_poly', 'forged_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.02 },
        bladeCurve: { type: 'number', group: 'proportion', default: 0.042, min: 0.015, max: 0.070, step: 0.005 },
        hasFingerGuardAndRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Curved Boning', values: { finish: 'damascus_walnut', accentColor: '', bladeLength: 0.34, bladeCurve: 0.042, hasFingerGuardAndRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Paring Boning Knife', values: { finish: 'stainless_poly', accentColor: '', bladeLength: 0.26, bladeCurve: 0.018, hasFingerGuardAndRing: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Master Butcher Boning', values: { finish: 'forged_ebony', accentColor: '', bladeLength: 0.44, bladeCurve: 0.062, hasFingerGuardAndRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Forged Blade', values: { finish: 'forged_ebony', accentColor: '#FF9E2C', bladeLength: 0.36, bladeCurve: 0.048, hasFingerGuardAndRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stiff Straight Boner', values: { finish: 'stainless_poly', accentColor: '#2F6FD6', bladeLength: 0.32, bladeCurve: 0.015, hasFingerGuardAndRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['butcher_cleaver', 'wooden_chopping_block', 'honing_steel_rod', 'artisan_chef_knife'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['damascus_walnut', 'stainless_poly', 'forged_ebony'], 'damascus_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.26, 0.44, 0.34);
    const bladeCurve = clamp(options.bladeCurve, 0.015, 0.070, 0.042);
    const hasFingerGuardAndRing = options.hasFingerGuardAndRing !== undefined ? Boolean(options.hasFingerGuardAndRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, bladeCurve, hasFingerGuardAndRing, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        damascus_walnut: { blade: '#C6D1DC', bolster: '#D4A24C', tang: '#363D47', handle: '#7A4E2D', trim: '#B8893A', lanyard: '#5A3A22', glow: '#FF9E2C' },
        stainless_poly: { blade: '#D8E1EA', bolster: '#9AA6B4', tang: '#2E343D', handle: '#2F6FD6', trim: '#B8C4D0', lanyard: '#3A414A', glow: '#00E5FF' },
        forged_ebony: { blade: '#9BA6B2', bolster: '#525964', tang: '#252A32', handle: '#3D312B', trim: '#C87D3A', lanyard: '#6E3526', glow: '#FF6B2B' }
    };
    const pal = PALETTES[finish] || PALETTES.damascus_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.165 * S,
        gripHalfLen: 0.0825 * S,
        tangThickX: 0.014 * S,
        scaleThickX: 0.016 * S,
        bolsterY: 0.096 * S,
        bolsterThickX: 0.044 * S,
        bladeBaseY: 0.122 * S,
        bladeLen: bladeLength * S,
        bladeCurve: bladeCurve * S,
        bladeThickX: 0.016 * S,
        rRivet: 0.0085 * S,
        rRing: 0.016 * S,
        rBead: 0.011 * S
    });

    const matBlade = makeMat('mat_knife_blade', 'metal_hardware', { color: pal.blade, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92 });
    const matBolster = makeMat('mat_knife_bolster', 'metal_hardware', { color: pal.bolster, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matTang = makeMat('mat_knife_tang', 'metal_hardware', { color: pal.tang, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matHandle = makeMat('mat_knife_handle', 'wood_natural', {
        color: pal.handle, roughness: 0.72, metalness: 0.03,
        microKind: finish === 'stainless_poly' ? 'knurled_grip' : 'wood'
    });
    const matTrim = makeMat('mat_knife_trim', 'secondary_trim', { color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.85 });
    const matLanyard = makeMat('mat_knife_lanyard', 'cloth_accent', { color: pal.lanyard, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matInlay = makeMat('mat_knife_inlay', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.damascus_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knife_blade) matByName.mat_knife_blade.color.set(p.blade);
        if (matByName.mat_knife_bolster) matByName.mat_knife_bolster.color.set(p.bolster);
        if (matByName.mat_knife_tang) matByName.mat_knife_tang.color.set(p.tang);
        if (matByName.mat_knife_handle) matByName.mat_knife_handle.color.set(p.handle);
        if (matByName.mat_knife_trim) matByName.mat_knife_trim.color.set(p.trim);
        if (matByName.mat_knife_lanyard) matByName.mat_knife_lanyard.color.set(p.lanyard);
        if (matByName.mat_knife_inlay) {
            matByName.mat_knife_inlay.color.set(g);
            setDayEmissive(matByName.mat_knife_inlay, g, 0.22);
            setNightEmissive(matByName.mat_knife_inlay, g, 1.45);
        }
    });

    const tangPts = [
        [-0.024 * S, -L.gripHalfLen - 0.012 * S],
        [0.022 * S, -L.gripHalfLen - 0.010 * S],
        [0.018 * S, -0.036 * S],
        [0.024 * S, 0.008 * S],
        [0.019 * S, 0.052 * S],
        [0.028 * S, L.gripHalfLen + 0.012 * S],
        [-0.020 * S, L.gripHalfLen + 0.012 * S],
        [-0.023 * S, 0.020 * S],
        [-0.020 * S, -0.040 * S]
    ];
    const tangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tangPts, L.tangThickX, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    const tangMesh = markNamedPart(makeMesh('knife_full_tang', tangGeo, matTang));
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const scalePts = [
        [-0.020 * S, -L.gripHalfLen - 0.004 * S],
        [0.018 * S, -L.gripHalfLen - 0.002 * S],
        [0.014 * S, -0.036 * S],
        [0.020 * S, 0.008 * S],
        [0.015 * S, 0.052 * S],
        [0.022 * S, L.gripHalfLen + 0.002 * S],
        [-0.016 * S, L.gripHalfLen + 0.002 * S],
        [-0.019 * S, 0.020 * S],
        [-0.016 * S, -0.040 * S]
    ];
    const scaleGeo = makeBeveledExtrude(scalePts, L.scaleThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 });
    const scaleOffsetX = L.tangThickX * 0.5 + L.scaleThickX * 0.5 - 0.002 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const scaleMesh = markNamedPart(makeMesh(`knife_scale_${tag}`, scaleGeo, matHandle));
        scaleMesh.position.set(sx * scaleOffsetX, 0, 0);
        animGroup.add(scaleMesh);
    }
    scaleGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetYList = [-0.052 * S, 0.0, 0.052 * S];
    const rivetX = scaleOffsetX + L.scaleThickX * 0.5 - 0.0015 * S;
    for (let i = 0; i < rivetYList.length; i++) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`knife_tang_rivet_${i + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
            riv.scale.set(0.55, 1.0, 1.0);
            riv.position.set(sx * rivetX, rivetYList[i], 0.001 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.056 * S, 0.010 * S, 2, 2.45, 0.88), 0.12);
    const pommelMesh = markNamedPart(makeMesh('knife_pommel_cap', pommelGeo, matBolster));
    pommelMesh.position.set(0, -L.gripHalfLen - 0.014 * S, -0.002 * S);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const pommelPlateGeo = makeRoundedBox(0.032 * S, 0.014 * S, 0.042 * S, 0.005 * S, 2, 2.4);
    const pommelPlate = makeMesh('knife_pommel_end_plate', pommelPlateGeo, matTang);
    pommelPlate.position.set(0, -L.gripHalfLen - 0.028 * S, -0.002 * S);
    animGroup.add(pommelPlate);
    pommelPlateGeo.dispose();

    const collarBotGeo = makeRoundedBox(0.040 * S, 0.012 * S, 0.050 * S, 0.004 * S, 2, 2.4);
    const collarBot = makeMesh('knife_grip_collar_bot', collarBotGeo, matTrim);
    collarBot.position.set(0, -L.gripHalfLen + 0.003 * S, -0.001 * S);
    animGroup.add(collarBot);
    collarBotGeo.dispose();

    const collarTopGeo = makeRoundedBox(0.041 * S, 0.012 * S, 0.054 * S, 0.004 * S, 2, 2.4);
    const collarTop = makeMesh('knife_grip_collar_top', collarTopGeo, matTrim);
    collarTop.position.set(0, L.gripHalfLen + 0.001 * S, 0.004 * S);
    animGroup.add(collarTop);
    collarTopGeo.dispose();

    const thumbPadGeo = makeRoundedBox(0.008 * S, 0.030 * S, 0.022 * S, 0.003 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`knife_thumb_pad_${sx > 0 ? 'l' : 'r'}`, thumbPadGeo, matTang);
        pad.position.set(sx * (L.bolsterThickX * 0.5 + 0.001 * S), L.bolsterY + 0.002 * S, -0.006 * S);
        animGroup.add(pad);
    }
    thumbPadGeo.dispose();

    const bolsterPts = [
        [-0.026 * S, -0.018 * S],
        [0.036 * S, -0.018 * S],
        [0.044 * S, 0.006 * S],
        [0.036 * S, 0.032 * S],
        [-0.022 * S, 0.034 * S],
        [-0.028 * S, 0.008 * S]
    ];
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bolsterPts, L.bolsterThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('knife_bolster_body', bolsterGeo, matBolster));
    bolsterMesh.position.set(0, L.bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.036 * S, 0.044 * S, 0.004 * S, 2, 2.45), 0.10);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`knife_bolster_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
        cheek.position.set(sx * (L.bolsterThickX * 0.5 - 0.001 * S), L.bolsterY + 0.008 * S, 0.006 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const heelStopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.032 * S, 0.007 * S, 2, 2.5), 0.12);
    const heelStop = makeMesh('knife_choil_guard_heel', heelStopGeo, matTang);
    heelStop.position.set(0, L.bolsterY + 0.024 * S, 0.030 * S);
    animGroup.add(heelStop);
    heelStopGeo.dispose();

    const stampMat = makeCanvasDecal('mat_knife_maker_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E232B';
        ctx2d.beginPath();
        ctx2d.roundRect(18, 18, w - 36, h - 36, 26);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.bolster;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.62);
        ctx2d.quadraticCurveTo(w * 0.50, h * 0.26, w * 0.76, h * 0.62);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F5EDE0';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP3D', w * 0.5, h * 0.68, w * 0.68);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('knife_maker_stamp_l', bolsterMesh, stampMat, [0.026 * S, 0.026 * S], { face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });
    mountSurfaceDecal('knife_maker_stamp_r', bolsterMesh, stampMat, [0.026 * S, 0.026 * S], { face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bolsterY + 0.012 * S, 0.026 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const inlayGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), 0.14);
    const inlayMesh = makeMesh('knife_bolster_inlay', inlayGeo, matInlay, false);
    inlayMesh.scale.set(1.35, 0.90, 0.90);
    corePivot.add(inlayMesh);
    inlayGeo.dispose();

    const curve = L.bladeCurve;
    const bLen = L.bladeLen;
    const bladePts = [
        [-0.019 * S, -0.006 * S],
        [0.034 * S, -0.006 * S],
        [0.027 * S - curve * 0.10, bLen * 0.24],
        [0.017 * S - curve * 0.38, bLen * 0.52],
        [0.004 * S - curve * 0.72, bLen * 0.78],
        [-0.014 * S - curve, bLen],
        [-0.022 * S - curve * 0.76, bLen * 0.76],
        [-0.024 * S - curve * 0.42, bLen * 0.48],
        [-0.021 * S - curve * 0.14, bLen * 0.22]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.0055 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('knife_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineCurvePts = [
        [0, L.bladeBaseY - 0.004 * S, -0.019 * S],
        [0, L.bladeBaseY + bLen * 0.24, -0.021 * S - curve * 0.14],
        [0, L.bladeBaseY + bLen * 0.50, -0.024 * S - curve * 0.44],
        [0, L.bladeBaseY + bLen * 0.78, -0.022 * S - curve * 0.78],
        [0, L.bladeBaseY + bLen * 0.97, -0.015 * S - curve * 0.98]
    ];
    const spineRibGeo = bakeConvexEdgeHighlight(makeTaperedTube(spineCurvePts, [0.0105 * S, 0.0095 * S, 0.0085 * S, 0.0065 * S, 0.0035 * S], 18, 8, { profile: 'd_trim', normalHint: [0, 0, -1] }), 0.12);
    const spineRib = markNamedPart(makeMesh('knife_blade_spine_rib', spineRibGeo, matTang));
    animGroup.add(spineRib);
    spineRibGeo.dispose();

    const edgeCurvePts = [
        [0, L.bladeBaseY + 0.006 * S, 0.032 * S],
        [0, L.bladeBaseY + bLen * 0.25, 0.025 * S - curve * 0.10],
        [0, L.bladeBaseY + bLen * 0.52, 0.015 * S - curve * 0.38],
        [0, L.bladeBaseY + bLen * 0.78, 0.002 * S - curve * 0.72],
        [0, L.bladeBaseY + bLen * 0.97, -0.013 * S - curve * 0.96]
    ];
    const edgeStripGeo = bakeConvexEdgeHighlight(makeTaperedTube(edgeCurvePts, [0.0055 * S, 0.0050 * S, 0.0045 * S, 0.0038 * S, 0.0025 * S], 18, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [1, 0, 0] }), 0.18);
    const edgeStrip = makeMesh('knife_blade_bevel_strip', edgeStripGeo, matBlade);
    animGroup.add(edgeStrip);
    edgeStripGeo.dispose();

    for (const sx of [-1, 1]) {
        const fullerPts = [
            [sx * (L.bladeThickX * 0.5 + 0.0012 * S), L.bladeBaseY + bLen * 0.12, -0.004 * S - curve * 0.06],
            [sx * (L.bladeThickX * 0.5 + 0.0012 * S), L.bladeBaseY + bLen * 0.42, -0.008 * S - curve * 0.32],
            [sx * (L.bladeThickX * 0.5 + 0.0012 * S), L.bladeBaseY + bLen * 0.70, -0.011 * S - curve * 0.66]
        ];
        const fullerGeo = makeTaperedTube(fullerPts, [0.0036 * S, 0.0042 * S, 0.0024 * S], 12, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [sx, 0, 0] });
        const fuller = makeMesh(`knife_blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matTang);
        animGroup.add(fuller);
        fullerGeo.dispose();
    }

    const jimpGeo = makeRoundedBox(0.019 * S, 0.007 * S, 0.009 * S, 0.002 * S, 2, 2.3);
    for (let i = 0; i < 4; i++) {
        const jimp = makeMesh(`knife_spine_jimping_${i + 1}`, jimpGeo, matBolster);
        jimp.position.set(0, L.bladeBaseY + (0.012 + i * 0.013) * S, -0.023 * S - i * 0.0015 * S);
        animGroup.add(jimp);
    }
    jimpGeo.dispose();

    if (hasFingerGuardAndRing) {
        const guardPts = [
            [0.014 * S, -0.016 * S],
            [0.072 * S, -0.022 * S],
            [0.082 * S, -0.004 * S],
            [0.068 * S, 0.014 * S],
            [0.034 * S, 0.016 * S],
            [0.014 * S, 0.012 * S]
        ];
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.032 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
        const guardMesh = markNamedPart(makeMesh('knife_butcher_guard_hook', guardGeo, matBolster));
        guardMesh.position.set(0, L.bolsterY + 0.002 * S, 0.006 * S);
        animGroup.add(guardMesh);
        guardGeo.dispose();

        const gRivGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const gr = makeMesh(`knife_guard_rivet_${sx > 0 ? 'l' : 'r'}`, gRivGeo, matTrim);
            gr.position.set(sx * 0.017 * S, L.bolsterY + 0.001 * S, 0.054 * S);
            animGroup.add(gr);
        }
        gRivGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0045 * S, 6, 12);
        const pommelRing = markNamedPart(makeMesh('knife_lanyard_ring', ringGeo, matTrim));
        pommelRing.position.set(0, -L.gripHalfLen - 0.038 * S, -0.002 * S);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.gripHalfLen - 0.044 * S, -0.002 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('knife_lanyard_strap', [
            [0, 0, 0],
            [0.006 * S, -0.055 * S, -0.008 * S],
            [0.010 * S, -0.115 * S, -0.012 * S]
        ], [0.008 * S, 0.009 * S, 0.006 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.45
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [L.rBead * 0.72, -0.012 * S], [L.rBead, -0.004 * S],
            [L.rBead, 0.004 * S], [L.rBead * 0.72, 0.012 * S], [0, 0.012 * S]
        ], 12), 0.12);
        const beadMesh = makeMesh('knife_lanyard_bead', beadGeo, matBolster);
        beadMesh.position.set(0, -0.016 * S, 0);
        lanyard.bones[1].add(beadMesh);
        beadGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeBaseY + L.bladeLen, -0.014 * S - L.bladeCurve], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_boning_knife_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}