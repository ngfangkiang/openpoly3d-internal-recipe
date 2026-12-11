// Asset: cold_pack | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Cryo Gel Cold Pack: vinyl_chibi medical pickup with frosted TPU shell, opaque cryo gel core,
// thermal LED indicator pod, removable neoprene compression wrap, and 512px front/back clinical decals.

export const meta = {
    id: 'cold_pack',
    name: 'Cryo Gel Cold Pack',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'consumable_medical', 'cryo_compress'],
    sceneTags: ['medical', 'cold_pack', 'ice_pack', 'cryo', 'first_aid', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cryo_blue', options: ['cryo_blue', 'arctic_mint', 'medic_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pouchThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        hasWrapStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Standard Cryo Pack',
            values: { colorway: 'cryo_blue', accentColor: '', pouchThickness: 1.0, hasWrapStrap: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Mint Gel',
            values: { colorway: 'arctic_mint', accentColor: '', pouchThickness: 0.80, hasWrapStrap: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Heavy Duty Cryo Wrap',
            values: { colorway: 'cryo_blue', accentColor: '', pouchThickness: 1.25, hasWrapStrap: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Active Frost Telemetry',
            values: { colorway: 'cryo_blue', accentColor: '#00E5FF', pouchThickness: 1.05, hasWrapStrap: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Emergency Bare Pack',
            values: { colorway: 'medic_red', accentColor: '#FF3B6B', pouchThickness: 1.12, hasWrapStrap: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['first_aid_medkit', 'instant_heat_pack', 'electrolyte_flask', 'field_bandage_roll'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cryo_blue', 'arctic_mint', 'medic_red'], 'cryo_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pouchThickness = clamp(options.pouchThickness, 0.78, 1.28, 1.0);
    const hasWrapStrap = options.hasWrapStrap !== undefined ? Boolean(options.hasWrapStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, pouchThickness, hasWrapStrap, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'rare'
    });

    const PALETTES = {
        cryo_blue: {
            flange: '#DCE9F5',
            gel: '#29A9F8',
            strap: '#2B3E56',
            hardware: '#B8C4D0',
            pod: '#EEF5FB',
            led: '#00E5FF',
            labelBg: '#F4FAFF',
            labelInk: '#1A4B7C',
            labelAccent: '#00A8E8'
        },
        arctic_mint: {
            flange: '#DCF3EE',
            gel: '#24C7A8',
            strap: '#244A48',
            hardware: '#C2CFD8',
            pod: '#F0FAF8',
            led: '#38F2D1',
            labelBg: '#F2FCF9',
            labelInk: '#16594D',
            labelAccent: '#1AB89A'
        },
        medic_red: {
            flange: '#F5E4E6',
            gel: '#E0485A',
            strap: '#3A3E4A',
            hardware: '#D4A24C',
            pod: '#FFF6E5',
            led: '#FF3B6B',
            labelBg: '#FFF5F6',
            labelInk: '#7D1E2B',
            labelAccent: '#D9364A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cryo_blue;
    const ledHex = resolveHex(accentColor, pal.led);
    const gelHex = resolveHex(accentColor, pal.gel);

    const L = strictLayout({
        S,
        packW: 0.275 * S,
        packH: 0.345 * S,
        packD: 0.082 * S * pouchThickness,
        flangeW: 0.312 * S,
        flangeH: 0.382 * S,
        flangeD: 0.018 * S,
        baseH: 0.024 * S,
        tabW: 0.118 * S,
        tabH: 0.052 * S,
        centerY: 0.205 * S,
        strapY: 0.132 * S,
        strapH: 0.054 * S,
        rGrommet: 0.015 * S,
        rBead: 0.015 * S,
        rLed: 0.0085 * S
    });

    const matFlange = makeMat('mat_pack_flange', 'primary_surface', {
        color: pal.flange,
        roughness: 0.56,
        metalness: 0.04,
        microKind: 'rubber',
        aoMode: 'cool'
    });
    const matTpu = makeMat('mat_pack_tpu', 'glass_clear', {
        color: '#E4F6FF',
        roughness: 0.10,
        metalness: 0.08,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matGel = makeMat('mat_pack_gel', 'emissive_core', {
        color: gelHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: gelHex,
        emissiveIntensity: nightMode ? 0.42 : 0.08,
        dayEmissive: gelHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: gelHex,
        nightEmissiveIntensity: 0.42,
        nightUseAccent: true
    });
    const matStrap = makeMat('mat_pack_strap', 'cloth_accent', {
        color: pal.strap,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_pack_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matPod = makeMat('mat_pack_pod', 'secondary_trim', {
        color: pal.pod,
        roughness: 0.44,
        metalness: 0.06
    });
    const matLed = makeMat('mat_pack_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const frontDecalMat = makeCanvasDecal('mat_pack_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.labelBg;
        ctx.beginPath();
        ctx.roundRect(18, 18, w - 36, h - 36, 36);
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = pal.labelAccent;
        ctx.stroke();

        ctx.fillStyle = pal.labelAccent;
        ctx.fillRect(68, 72, 26, 86);
        ctx.fillRect(38, 102, 86, 26);

        ctx.fillStyle = pal.labelInk;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('CRYO GEL', 150, 96, w - 190);

        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = pal.labelAccent;
        ctx.fillText('-18°C RAPID COOL', 150, 146, w - 190);

        ctx.strokeStyle = pal.labelInk;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(46, 204);
        ctx.lineTo(w - 46, 204);
        ctx.stroke();

        ctx.fillStyle = pal.labelInk;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('REUSABLE • NON-TOXIC', 46, 250, w - 92);

        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i < 4 ? pal.labelAccent : '#B8CBD9';
            ctx.fillRect(46 + i * 68, 294, 52, 26);
        }
    }, { width: 512, height: 384, roughness: 0.42, metalness: 0.02, transparent: true });

    const backDecalMat = makeCanvasDecal('mat_pack_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.labelBg;
        ctx.beginPath();
        ctx.roundRect(22, 22, w - 44, h - 44, 32);
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = pal.labelInk;
        ctx.stroke();

        ctx.fillStyle = pal.labelInk;
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('COLD THERAPY SPEC', w * 0.5, 86, w - 80);

        ctx.font = '28px sans-serif';
        ctx.fillText('1. FREEZE 2 HRS BEFORE USE', w * 0.5, 152, w - 90);
        ctx.fillText('2. APPLY 15-20 MIN MAX', w * 0.5, 204, w - 90);
        ctx.fillText('3. STORE FLAT AT -18°C', w * 0.5, 256, w - 90);

        ctx.fillStyle = pal.labelAccent;
        ctx.fillRect(96, 300, w - 192, 16);
    }, { width: 512, height: 384, roughness: 0.48, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cryo_blue;
        const gHex = rHex(applied.accentColor, p.gel);
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_pack_flange) matByName.mat_pack_flange.color.set(p.flange);
        if (matByName.mat_pack_strap) matByName.mat_pack_strap.color.set(p.strap);
        if (matByName.mat_pack_hardware) matByName.mat_pack_hardware.color.set(p.hardware);
        if (matByName.mat_pack_pod) matByName.mat_pack_pod.color.set(p.pod);
        if (matByName.mat_pack_gel) {
            matByName.mat_pack_gel.color.set(gHex);
            setDayEmissive(matByName.mat_pack_gel, gHex, 0.08);
            setNightEmissive(matByName.mat_pack_gel, gHex, 0.42);
        }
        if (matByName.mat_pack_led) {
            matByName.mat_pack_led.color.set(lHex);
            setDayEmissive(matByName.mat_pack_led, lHex, 0.40);
            setNightEmissive(matByName.mat_pack_led, lHex, 1.55);
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    const baseGussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW * 0.92, L.baseH, L.packD * 0.96, 0.008 * S, 2, 2.3));
    const baseGusset = markNamedPart(makeMesh('cold_pack_base_gusset', baseGussetGeo, matFlange));
    baseGusset.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseGusset);
    baseGussetGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeD, 0.009 * S, 2, 2.35));
    const flangeMesh = markNamedPart(makeMesh('cold_pack_flange', flangeGeo, matFlange));
    flangeMesh.position.set(0, L.centerY, 0);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    const pouchOuterGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.030 * S, 3, 2.55);
    const pouchOuterMesh = markNamedPart(makeMesh('cold_pack_pouch_outer', pouchOuterGeo, matTpu, false));
    pouchOuterMesh.position.set(0, L.centerY, 0);
    animGroup.add(pouchOuterMesh);
    pouchOuterGeo.dispose();

    const gelCoreGeo = makeRoundedBox(
        L.packW - 0.024 * S,
        L.packH - 0.024 * S,
        Math.max(0.026 * S, L.packD - 0.022 * S),
        0.024 * S,
        3,
        2.5
    );
    const gelCoreMesh = markNamedPart(makeMesh('cold_pack_gel_core', gelCoreGeo, matGel, false));
    corePivot.add(gelCoreMesh);
    gelCoreGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(L.rBead, 10, 8);
    const beadCoords = [
        [-0.068, 0.088, 0.014, 1.05],
        [0.056, 0.072, -0.012, 0.92],
        [-0.032, 0.018, -0.015, 0.85],
        [0.074, -0.022, 0.012, 0.98],
        [-0.062, -0.084, 0.013, 0.90],
        [0.028, -0.095, -0.011, 1.02]
    ];
    for (let i = 0; i < beadCoords.length; i++) {
        const [bx, by, bz, bs] = beadCoords[i];
        const bead = makeMesh(`cold_pack_gel_bead_${i + 1}`, beadGeo, matGel, false);
        bead.position.set(bx * S, by * S, bz * S * pouchThickness);
        bead.scale.setScalar(bs);
        corePivot.add(bead);
    }
    beadGeo.dispose();

    const baffleOffsetsY = [-0.078 * S, 0.012 * S];
    for (const [bi, by] of baffleOffsetsY.entries()) {
        for (const [si, sgnZ] of [1, -1].entries()) {
            const bGeo = makeRoundedBox(L.packW * 0.72, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.2);
            const bMesh = makeMesh(`cold_pack_baffle_${bi + 1}_${si === 0 ? 'f' : 'b'}`, bGeo, matFlange);
            bMesh.position.set(0, L.centerY + by, sgnZ * (L.packD * 0.5 - 0.002 * S));
            animGroup.add(bMesh);
            bGeo.dispose();
        }
    }

    const topY = L.centerY + L.flangeH * 0.5;
    const topTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tabW, L.tabH, L.flangeD * 1.15, 0.008 * S, 2, 2.3));
    const topTab = markNamedPart(makeMesh('cold_pack_top_tab', topTabGeo, matFlange));
    topTab.position.set(0, topY + L.tabH * 0.34, 0);
    animGroup.add(topTab);
    topTabGeo.dispose();

    const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGrommet * 0.62, -L.flangeD * 0.72],
        [L.rGrommet * 1.28, -L.flangeD * 0.72],
        [L.rGrommet * 1.32, 0],
        [L.rGrommet * 1.28, L.flangeD * 0.72],
        [L.rGrommet * 0.62, L.flangeD * 0.72],
        [L.rGrommet * 0.62, -L.flangeD * 0.72]
    ], 16));
    const grommet = markNamedPart(makeMesh('cold_pack_grommet', grommetGeo, matHardware));
    grommet.rotation.x = Math.PI * 0.5;
    grommet.position.set(0, topY + L.tabH * 0.42, 0);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const crimpGeo = makeRoundedBox(0.022 * S, 0.010 * S, L.flangeD * 1.32, 0.003 * S, 1, 2.2);
    for (const [ci, cx] of [-0.115, -0.078, 0.078, 0.115].entries()) {
        const crimp = makeMesh(`cold_pack_top_crimp_${ci + 1}`, crimpGeo, matFlange);
        crimp.position.set(cx * S, topY - 0.006 * S, 0);
        animGroup.add(crimp);
    }
    crimpGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, L.flangeD + 0.010 * S, 0.006 * S, 2, 2.3));
    const cornerCoords = [
        [-L.flangeW * 0.46, L.centerY + L.flangeH * 0.45],
        [L.flangeW * 0.46, L.centerY + L.flangeH * 0.45],
        [-L.flangeW * 0.46, L.centerY - L.flangeH * 0.45],
        [L.flangeW * 0.46, L.centerY - L.flangeH * 0.45]
    ];
    for (let i = 0; i < cornerCoords.length; i++) {
        const clip = makeMesh(`cold_pack_corner_clip_${i + 1}`, clipGeo, matHardware);
        clip.position.set(cornerCoords[i][0], cornerCoords[i][1], 0);
        animGroup.add(clip);
    }
    clipGeo.dispose();

    const podX = L.flangeW * 0.44;
    const podY = L.centerY + L.flangeH * 0.16;
    const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, L.flangeD + 0.022 * S, 0.008 * S, 2, 2.3));
    const podBody = markNamedPart(makeMesh('cold_pack_temp_pod', podBodyGeo, matPod));
    podBody.position.set(podX, podY, 0.004 * S);
    animGroup.add(podBody);
    podBodyGeo.dispose();

    const podBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rLed * 1.48, 0],
        [L.rLed * 1.42, 0.008 * S],
        [L.rLed * 0.92, 0.008 * S],
        [0, 0.004 * S]
    ], 14));
    const podBezel = makeMesh('cold_pack_temp_bezel', podBezelGeo, matHardware);
    podBezel.rotation.x = Math.PI * 0.5;
    podBezel.position.set(podX, podY + 0.012 * S, (L.flangeD + 0.022 * S) * 0.5 + 0.002 * S);
    animGroup.add(podBezel);
    podBezelGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
    const ledMesh = markNamedPart(makeMesh('cold_pack_temp_led', ledGeo, matLed, false));
    ledMesh.position.set(podX, podY + 0.012 * S, (L.flangeD + 0.022 * S) * 0.5 + 0.008 * S);
    animGroup.add(ledMesh);
    ledGeo.dispose();

    if (hasWrapStrap) {
        const hw = L.flangeW * 0.5 + 0.007 * S;
        const hd = L.packD * 0.5 + 0.008 * S;
        const strapPts = [
            [-hw, L.strapY, hd * 0.65],
            [-hw * 0.62, L.strapY, hd],
            [0, L.strapY, hd * 1.04],
            [hw * 0.62, L.strapY, hd],
            [hw, L.strapY, hd * 0.65],
            [hw, L.strapY, -hd * 0.65],
            [hw * 0.62, L.strapY, -hd],
            [0, L.strapY, -hd * 1.04],
            [-hw * 0.62, L.strapY, -hd],
            [-hw, L.strapY, -hd * 0.65]
        ];
        const strapGeo = makeTaperedTube(strapPts, L.strapH * 0.5, 28, 8, {
            profile: 'strap',
            aspect: 0.24,
            closed: true,
            normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh('cold_pack_wrap_strap', strapGeo, matStrap)));
        strapGeo.dispose();

        const velcroGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.strapH * 0.86, 0.012 * S, 0.004 * S, 2, 2.2));
        const velcro = makeMesh('cold_pack_velcro_tab', velcroGeo, matStrap);
        velcro.position.set(-0.042 * S, L.strapY, hd + 0.006 * S);
        animGroup.add(velcro);
        velcroGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.strapH * 1.12, 0.016 * S, 0.005 * S, 2, 2.3));
        const buckle = markNamedPart(makeMesh('cold_pack_strap_buckle', buckleGeo, matHardware));
        buckle.position.set(0.048 * S, L.strapY, hd + 0.007 * S);
        animGroup.add(buckle);
        buckleGeo.dispose();

        const pinGeo = makeRoundedBox(0.010 * S, L.strapH * 0.94, 0.020 * S, 0.003 * S, 1, 2.2);
        const pin = makeMesh('cold_pack_buckle_pin', pinGeo, matPod);
        pin.position.set(0.048 * S, L.strapY, hd + 0.009 * S);
        animGroup.add(pin);
        pinGeo.dispose();

        const loopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.strapH * 1.08, 0.026 * S, 0.004 * S, 1, 2.2));
        for (const [si, sgnX] of [-1, 1].entries()) {
            const loop = makeMesh(`cold_pack_strap_loop_${si === 0 ? 'l' : 'r'}`, loopGeo, matHardware);
            loop.position.set(sgnX * (hw + 0.003 * S), L.strapY, 0);
            animGroup.add(loop);
        }
        loopGeo.dispose();
    }

    mountSurfaceDecal('cold_pack_front_decal', pouchOuterMesh, frontDecalMat, [0.168 * S, 0.126 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0.052 * S],
        conformToSurface: 'auto',
        parent: animGroup
    });

    mountSurfaceDecal('cold_pack_back_decal', pouchOuterMesh, backDecalMat, [0.164 * S, 0.122 * S], {
        face: '-z',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0.052 * S],
        conformToSurface: 'auto',
        parent: animGroup
    });

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_cold_pack_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}