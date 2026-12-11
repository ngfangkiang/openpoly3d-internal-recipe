// Asset: modular_floating_platform | Pack: platformer | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular floating platform with underside repulsor core, optional thruster pods, and rail/bumper variants.

export const meta = {
    id: 'modular_floating_platform',
    name: 'Modular Floating Platform',
    pack: 'platformer',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'air', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_deck', 'hover_repulsor', 'tiling_platform'],
    sceneTags: ['platformer', 'floating', 'platform', 'modular', 'hover', 'scifi', 'arcade'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sky_alloy', options: ['sky_alloy', 'ancient_sky_stone', 'hazard_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckDepth: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        hullThickness: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.64, step: 0.04 },
        guardRailStyle: { type: 'select', group: 'structure', default: 'back_rail', options: ['none', 'back_rail', 'dual_bumper'] },
        hasThrusterPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sky Alloy Hover Deck',
            values: { colorway: 'sky_alloy', accentColor: '', deckDepth: 1.8, hullThickness: 0.48, guardRailStyle: 'back_rail', hasThrusterPods: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Catwalk',
            values: { colorway: 'sky_alloy', accentColor: '', deckDepth: 1.4, hullThickness: 0.36, guardRailStyle: 'none', hasThrusterPods: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Hazard Arena Deck',
            values: { colorway: 'hazard_industrial', accentColor: '', deckDepth: 2.2, hullThickness: 0.64, guardRailStyle: 'dual_bumper', hasThrusterPods: true, nightMode: false }
        },
        night_or_state: {
            label: 'Neon Night Hover Platform',
            values: { colorway: 'sky_alloy', accentColor: '#00E5FF', deckDepth: 1.8, hullThickness: 0.52, guardRailStyle: 'dual_bumper', hasThrusterPods: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ancient Sky Stone Slab',
            values: { colorway: 'ancient_sky_stone', accentColor: '#3FB950', deckDepth: 1.6, hullThickness: 0.56, guardRailStyle: 'back_rail', hasThrusterPods: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_jump_pad_platform', 'modular_bridge_span_2m', 'modular_laser_gate_2m', 'platformer_checkpoint_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sky_alloy', 'ancient_sky_stone', 'hazard_industrial'], 'sky_alloy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckDepth = clamp(options.deckDepth, 1.4, 2.2, 1.8);
    const hullThickness = clamp(options.hullThickness, 0.36, 0.64, 0.48);
    const guardRailStyle = pick(options.guardRailStyle, ['none', 'back_rail', 'dual_bumper'], 'back_rail');
    const hasThrusterPods = options.hasThrusterPods !== undefined ? Boolean(options.hasThrusterPods) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckDepth, hullThickness, guardRailStyle, hasThrusterPods, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sky_alloy: {
            deck: '#CFD9E4',
            chassis: '#4E5A6A',
            trim: '#36404D',
            metal: '#A6B4C4',
            brass: '#D4A24C',
            core: '#00E5FF',
            stencilBg: '#3A4656',
            stencilInk: '#EEF5FB'
        },
        ancient_sky_stone: {
            deck: '#828B96',
            chassis: '#58626E',
            trim: '#424A54',
            metal: '#64707C',
            brass: '#C99A3E',
            core: '#3FB950',
            stencilBg: '#46505C',
            stencilInk: '#D9E8DA'
        },
        hazard_industrial: {
            deck: '#525A65',
            chassis: '#353B45',
            trim: '#E0A12E',
            metal: '#8A96A4',
            brass: '#D4A24C',
            core: '#FF9E2C',
            stencilBg: '#2B3038',
            stencilInk: '#F5C451'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sky_alloy;
    const coreHex = resolveHex(accentColor, pal.core);

    const deckH = clamp(hullThickness * 0.34, 0.13, 0.22, 0.16);
    const chassisH = clamp(hullThickness * 0.38, 0.14, 0.26, 0.18);
    const keelH = clamp(hullThickness * 0.28, 0.10, 0.20, 0.14);
    const shroudH = 0.12;
    const podH = 0.20;
    const podY = -(deckH + chassisH * 0.56);

    const L = strictLayout({
        platW: 2.0,
        platD: deckDepth,
        hullH: hullThickness,
        deckH,
        chassisH,
        keelH,
        chassisY: -(deckH + chassisH * 0.5 - 0.012),
        keelY: -(deckH + chassisH + keelH * 0.5 - 0.026),
        shroudH,
        shroudBotY: -(deckH + chassisH + keelH + shroudH - 0.056),
        rShroud: 0.28,
        rPod: 0.14,
        podH,
        podX: 0.72,
        podY,
        podBotY: podY - podH * 0.5,
        railH: 0.62,
        bumperH: 0.105,
        rBolt: 0.036
    });

    const aoRange = [L.shroudBotY, 0.0];
    const matDeck = makeMat('mat_plat_deck', 'primary_surface', {
        color: pal.deck,
        roughness: colorway === 'ancient_sky_stone' ? 0.88 : 0.82,
        metalness: 0.04,
        microTexture: true,
        microKind: colorway === 'ancient_sky_stone' ? 'stone' : 'panel_lines',
        aoYRange: aoRange
    });
    const matChassis = makeMat('mat_plat_chassis', 'secondary_trim', {
        color: pal.chassis,
        roughness: 0.72,
        metalness: 0.08,
        microTexture: true,
        microKind: roleProfile.accentMicroKind || 'metal',
        aoYRange: aoRange
    });
    const matTrim = makeMat('mat_plat_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.62,
        metalness: 0.14,
        aoYRange: aoRange
    });
    const matMetal = makeMat('mat_plat_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_plat_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matEmissive = makeMat('mat_plat_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_plat_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stencilBg;
        ctx.fillRect(10, 12, w - 20, h - 24);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 18, w - 32, h - 36);

        ctx.fillStyle = pal.stencilInk;
        for (let i = 0; i < 3; i++) {
            const cx = 54 + i * 32;
            ctx.beginPath();
            ctx.moveTo(cx, 44);
            ctx.lineTo(cx + 18, h * 0.5);
            ctx.lineTo(cx, h - 44);
            ctx.lineTo(cx - 12, h - 44);
            ctx.lineTo(cx + 6, h * 0.5);
            ctx.lineTo(cx - 12, 44);
            ctx.closePath();
            ctx.fill();
        }

        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PLT-02M', w * 0.56, h * 0.5, w * 0.46);

        ctx.fillStyle = pal.brass;
        ctx.fillRect(w - 92, 42, 44, h - 84);
    }, { width: 512, height: 192, roughness: 0.58, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sky_alloy;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_plat_deck) matByName.mat_plat_deck.color.set(p.deck);
        if (matByName.mat_plat_chassis) matByName.mat_plat_chassis.color.set(p.chassis);
        if (matByName.mat_plat_trim) matByName.mat_plat_trim.color.set(p.trim);
        if (matByName.mat_plat_metal) matByName.mat_plat_metal.color.set(p.metal);
        if (matByName.mat_plat_brass) matByName.mat_plat_brass.color.set(p.brass);
        if (matByName.mat_plat_core) {
            matByName.mat_plat_core.color.set(cHex);
            setDayEmissive(matByName.mat_plat_core, cHex, 0.42);
            setNightEmissive(matByName.mat_plat_core, cHex, 1.65);
        }
    });

    const deckSlabGeo = makeRoundedBox(L.platW, L.deckH, L.platD, 0.016, { segments: 2, smoothness: 2.4, flatAxes: ['x'] });
    const deckSlab = markNamedPart(makeMesh('platform_deck_slab', deckSlabGeo, matDeck));
    deckSlab.position.set(0, -L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    const chassisGeo = makeRoundedBox(1.76, L.chassisH, L.platD - 0.18, 0.020, { segments: 2, smoothness: 2.35, taper: 1.09, taperAnchor: 'bottom' });
    const chassis = markNamedPart(makeMesh('platform_under_chassis', chassisGeo, matChassis));
    chassis.position.set(0, L.chassisY, 0);
    animGroup.add(chassis);

    const keelGeo = makeRoundedBox(1.24, L.keelH, L.platD * 0.56, 0.022, { segments: 2, smoothness: 2.35, taper: 1.14, taperAnchor: 'bottom' });
    const keel = markNamedPart(makeMesh('platform_keel_plinth', keelGeo, matTrim));
    keel.position.set(0, L.keelY, 0);
    animGroup.add(keel);

    const hatchGeo = makeRecessedPanel(0.64, 0.024, 0.46, 0.06, 0.012, 0.006, { face: '+y' });
    const centerHatch = markNamedPart(makeMesh('deck_center_hatch', hatchGeo, matTrim));
    centerHatch.position.set(0, 0.002, 0);
    animGroup.add(centerHatch);

    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.014, L.platD - 0.34, 0.005, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tread = makeMesh(`deck_tread_strip_${tag}`, treadGeo, matChassis);
        tread.position.set(sgn * 0.62, 0.001, 0);
        animGroup.add(tread);
    }
    treadGeo.dispose();

    const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.984, L.deckH * 0.68, 0.056, 0.010, 2, 2.5));
    const ledGeo = makeRoundedBox(1.12, L.deckH * 0.18, 0.020, 0.005, 1, 2.5);
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'front' : 'rear';
        const fascia = markNamedPart(makeMesh(`fascia_beam_${tag}`, fasciaGeo, matTrim));
        fascia.position.set(0, -L.deckH * 0.52, sgn * (L.platD * 0.5 + 0.014));
        animGroup.add(fascia);

        const conduitGeo = makeRecessedPanel(1.26, L.deckH * 0.44, 0.044, 0.032, 0.020, 0.006, { face: sgn > 0 ? '+z' : '-z' });
        const conduit = makeMesh(`conduit_bay_${tag}`, conduitGeo, matChassis);
        conduit.position.set(0, -L.deckH * 0.52, sgn * (L.platD * 0.5 + 0.040));
        animGroup.add(conduit);

        const led = makeMesh(`edge_led_${tag}`, ledGeo, matEmissive, false);
        led.position.set(0, -L.deckH * 0.52, sgn * (L.platD * 0.5 + 0.048));
        animGroup.add(led);
    }
    fasciaGeo.dispose();
    ledGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.deckH + L.chassisH * 0.52, 0.14, 0.012, 2, 2.5));
    const clampCoords = [
        ['fl', 0.90, L.platD * 0.5 - 0.14],
        ['fr', -0.90, L.platD * 0.5 - 0.14],
        ['rl', 0.90, -(L.platD * 0.5 - 0.14)],
        ['rr', -0.90, -(L.platD * 0.5 - 0.14)]
    ];
    for (const [ctag, cx, cz] of clampCoords) {
        const clampMesh = makeMesh(`coupler_clamp_${ctag}`, clampGeo, matMetal);
        clampMesh.position.set(cx, -(L.deckH + L.chassisH * 0.18) * 0.5 - 0.01, cz);
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const boltGeo = makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.12, 0.022, 6));
    const boltOffsets = [
        [0.86, L.platD * 0.5 - 0.12],
        [-0.86, L.platD * 0.5 - 0.12],
        [0.86, -(L.platD * 0.5 - 0.12)],
        [-0.86, -(L.platD * 0.5 - 0.12)]
    ];
    for (let i = 0; i < boltOffsets.length; i++) {
        const bolt = makeMesh(`deck_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(boltOffsets[i][0], 0.004, boltOffsets[i][1]);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    mountSurfaceDecal('deck_stencil_decal', deckSlab, matDecal, [1.06, 0.25], {
        face: '+y',
        surfaceOffset: 0.0045,
        offsetUV: [0, -(L.platD * 0.5 - 0.24)]
    });

    const shroudPts = [
        [0, 0.032],
        [L.rShroud * 0.68, 0.032],
        [L.rShroud * 0.84, 0.0],
        [L.rShroud, 0.018],
        [L.rShroud * 0.96, L.shroudH * 0.62],
        [L.rShroud * 0.82, L.shroudH],
        [0, L.shroudH]
    ];
    const shroudGeo = makeLatheProfile(shroudPts, 16);
    const repulsorShroud = markNamedPart(makeMesh('repulsor_shroud', shroudGeo, matMetal));
    repulsorShroud.position.set(0, L.shroudBotY, 0);
    animGroup.add(repulsorShroud);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.shroudBotY + 0.034, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 28, spinAxis: 'y' }
    }));

    const ringGeo = new THREE.TorusGeometry(L.rShroud * 0.62, 0.022, 8, 20);
    ringGeo.rotateX(Math.PI * 0.5);
    const emitterRing = markNamedPart(makeMesh('repulsor_emitter_ring', ringGeo, matEmissive, false));
    corePivot.add(emitterRing);
    ringGeo.dispose();

    const coreCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.082, 0));
    const coreCrystal = markNamedPart(makeMesh('repulsor_core_crystal', coreCrystalGeo, matEmissive, false));
    coreCrystal.position.set(0, -0.012, 0);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const vaneGeo = makeRoundedBox(0.022, 0.036, L.rShroud * 0.52, 0.005, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = i * (Math.PI * 0.5);
        const vane = makeMesh(`repulsor_vane_${i + 1}`, vaneGeo, matBrass);
        vane.position.set(Math.sin(ang) * L.rShroud * 0.34, 0.012, Math.cos(ang) * L.rShroud * 0.34);
        vane.rotation.y = ang;
        corePivot.add(vane);
    }
    vaneGeo.dispose();

    const strutZ = L.platD * 0.33;
    const strutCoords = [
        [0.74, strutZ, 0.44, L.platD * 0.21],
        [-0.74, strutZ, -0.44, L.platD * 0.21],
        [0.74, -strutZ, 0.44, -L.platD * 0.21],
        [-0.74, -strutZ, -0.44, -L.platD * 0.21]
    ];
    for (let i = 0; i < strutCoords.length; i++) {
        const [xA, zA, xB, zB] = strutCoords[i];
        makeStrutBetween(
            `keel_strut_${i + 1}`,
            [xA, -L.deckH + 0.015, zA],
            [xB, L.keelY, zB],
            [0.024, 0.020],
            matMetal,
            { embed: 0.02, radialSeg: 8, parent: animGroup }
        );
    }

    if (hasThrusterPods) {
        const podPts = [
            [0, 0.028],
            [L.rPod * 0.62, 0.028],
            [L.rPod * 0.84, 0.0],
            [L.rPod, 0.024],
            [L.rPod * 0.94, L.podH * 0.65],
            [L.rPod * 0.68, L.podH],
            [0, L.podH]
        ];
        const podGeo = makeLatheProfile(podPts, 14);
        const collarGeo = new THREE.TorusGeometry(L.rPod * 0.95, 0.018, 8, 16);
        collarGeo.rotateX(Math.PI * 0.5);
        const glowDiskGeo = new THREE.CylinderGeometry(L.rPod * 0.58, L.rPod * 0.52, 0.020, 12);

        for (const [idx, sgn] of [[-1, -1], [1, 1]].entries()) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.podX;

            const pod = markNamedPart(makeMesh(`thruster_pod_${tag}`, podGeo, matMetal));
            pod.position.set(px, L.podBotY, 0);
            animGroup.add(pod);

            const collar = makeMesh(`thruster_collar_${tag}`, collarGeo, matBrass);
            collar.position.set(px, L.podBotY + L.podH * 0.55, 0);
            animGroup.add(collar);

            const glow = makeMesh(`thruster_nozzle_glow_${tag}`, glowDiskGeo, matEmissive, false);
            glow.position.set(px, L.podBotY + 0.024, 0);
            animGroup.add(glow);

            makeStrutBetween(
                `thruster_pylon_${tag}`,
                [sgn * 0.48, L.chassisY, 0],
                [px, L.podY + 0.04, 0],
                [0.036, 0.028],
                matTrim,
                { embed: 0.025, radialSeg: 8, parent: animGroup }
            );

            addSocket(`thruster_fx_${idx + 1}`, animGroup, [px, L.podBotY, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
        }
        podGeo.dispose();
        collarGeo.dispose();
        glowDiskGeo.dispose();
    }

    if (guardRailStyle === 'back_rail') {
        const railZ = -(L.platD * 0.5 - 0.08);
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.railH, 0.056, 0.010, 2, 2.5));
        const baseGeo = makeRoundedBox(0.11, 0.032, 0.11, 0.008, 1, 2.5);
        const postXs = [-0.82, 0.0, 0.82];
        for (let i = 0; i < postXs.length; i++) {
            const post = makeMesh(`rail_post_${i + 1}`, postGeo, matMetal);
            post.position.set(postXs[i], L.railH * 0.5 - 0.01, railZ);
            animGroup.add(post);

            const base = makeMesh(`rail_base_${i + 1}`, baseGeo, matBrass);
            base.position.set(postXs[i], 0.006, railZ);
            animGroup.add(base);
        }
        postGeo.dispose();
        baseGeo.dispose();

        const topBar = markNamedPart(makeMesh('rail_top_bar', bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.052, 0.064, 0.012, 2, 2.5)), matTrim));
        topBar.position.set(0, L.railH - 0.02, railZ);
        animGroup.add(topBar);

        const midBar = makeMesh('rail_mid_bar', makeRoundedBox(1.88, 0.034, 0.038, 0.008, 1, 2.5), matMetal);
        midBar.position.set(0, L.railH * 0.48, railZ);
        animGroup.add(midBar);

        addCollider({
            name: 'col_back_rail',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.railH * 0.5, railZ],
            halfExtents: [0.97, L.railH * 0.5, 0.055],
            layer: 'architecture'
        });
    } else if (guardRailStyle === 'dual_bumper') {
        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.92, L.bumperH, 0.088, 0.016, 2, 2.4));
        const bClampGeo = makeRoundedBox(0.10, L.bumperH + 0.018, 0.108, 0.010, 1, 2.5);
        const beaconGeo = makeRoundedBox(0.064, 0.032, 0.044, 0.008, 1, 2.5);
        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'front' : 'rear';
            const bz = sgn * (L.platD * 0.5 - 0.046);
            const bumper = markNamedPart(makeMesh(`bumper_${tag}`, bumperGeo, matTrim));
            bumper.position.set(0, L.bumperH * 0.5 - 0.012, bz);
            animGroup.add(bumper);

            for (const xSgn of [-1, 1]) {
                const sideTag = xSgn > 0 ? 'l' : 'r';
                const bClamp = makeMesh(`bumper_clamp_${tag}_${sideTag}`, bClampGeo, matMetal);
                bClamp.position.set(xSgn * 0.72, L.bumperH * 0.5 - 0.010, bz);
                animGroup.add(bClamp);

                const beacon = makeMesh(`beacon_${tag}_${sideTag}`, beaconGeo, matEmissive, false);
                beacon.position.set(xSgn * 0.86, L.bumperH - 0.004, bz);
                animGroup.add(beacon);
            }
        }
        bumperGeo.dispose();
        bClampGeo.dispose();
        beaconGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_platform'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_platform'] });
    addSocket('top_stack', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_platform_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.hullH * 0.5, 0],
        halfExtents: [L.platW * 0.5, L.hullH * 0.5, L.platD * 0.5],
        layer: 'architecture'
    });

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