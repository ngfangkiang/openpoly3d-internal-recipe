// Asset: glass_prism_pyramid | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Faceted optical glass prism pyramid with levitating refractive core, metal edge ribs, optional gallery plinth & orbiting gimbal rings.
// Rig: handheld_showcase (core_pivot + ring_1_pivot + ring_2_pivot + socket_label_anchor)

export const meta = {
    id: 'glass_prism_pyramid',
    name: 'Glass Prism Pyramid',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'optical_prism', 'orbital_sculpture'],
    sceneTags: ['glass', 'prism', 'pyramid', 'crystal', 'abstract', 'optical', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crystal_prism', options: ['crystal_prism', 'obsidian_gold', 'aurora_quartz'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pyramidHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 0.98, step: 0.05 },
        orbitRingCount: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crystal Prism Hero', values: { colorway: 'crystal_prism', accentColor: '', pyramidHeight: 0.78, orbitRingCount: 1, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tabletop Bare Prism', values: { colorway: 'aurora_quartz', accentColor: '', pyramidHeight: 0.58, orbitRingCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Obelisk', values: { colorway: 'obsidian_gold', accentColor: '', pyramidHeight: 0.98, orbitRingCount: 2, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Spectrum Prism', values: { colorway: 'crystal_prism', accentColor: '#00E5FF', pyramidHeight: 0.82, orbitRingCount: 2, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Curator Gold Monolith', values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', pyramidHeight: 0.68, orbitRingCount: 0, hasPedestal: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['optical_dispersion_lens', 'floating_tesseract_cube', 'crystal_astrolabe_orb', 'holographic_icosahedron'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crystal_prism', 'obsidian_gold', 'aurora_quartz'], 'crystal_prism');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pyramidHeight = clamp(options.pyramidHeight, 0.58, 0.98, 0.78);
    const orbitRingCount = clampInt(options.orbitRingCount, 0, 2, 1);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pyramidHeight, orbitRingCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        crystal_prism: {
            frame: '#DCE4EC', metal: '#B8C4D0', brass: '#D4A24C', plinth: '#252A34',
            glass: '#8FD3F4', glow: '#00E5FF', shardA: '#FF3B6B', shardB: '#FF9E2C'
        },
        obsidian_gold: {
            frame: '#3A414A', metal: '#D4A24C', brass: '#E2C285', plinth: '#221E1C',
            glass: '#A8D8F0', glow: '#FF9E2C', shardA: '#00E5FF', shardB: '#FF3B6B'
        },
        aurora_quartz: {
            frame: '#E8F2F6', metal: '#8DA4B8', brass: '#C996C8', plinth: '#272D38',
            glass: '#B8E8F8', glow: '#FF3B6B', shardA: '#00E5FF', shardB: '#56A846'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crystal_prism;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const plinthHVal = hasPedestal ? 0.16 * S : 0;
    const collarHVal = hasPedestal ? 0.044 * S : 0;
    const baseBotYVal = hasPedestal ? plinthHVal + collarHVal - 0.008 * S : 0;
    const baseHVal = 0.082 * S;
    const stepHVal = 0.036 * S;
    const pyrBaseYVal = baseBotYVal + baseHVal + stepHVal - 0.012 * S;
    const pyrHVal = pyramidHeight * S;
    const baseWVal = 0.68 * S;
    const pyrSideVal = baseWVal * 0.80;

    const L = strictLayout({
        S,
        plinthW: 0.84 * S,
        plinthH: plinthHVal,
        plinthD: 0.84 * S,
        collarW: 0.74 * S,
        collarH: collarHVal,
        baseBotY: baseBotYVal,
        baseW: baseWVal,
        baseH: baseHVal,
        stepW: baseWVal - 0.072 * S,
        stepH: stepHVal,
        pyrSide: pyrSideVal,
        rPyrBase: pyrSideVal / Math.SQRT2,
        pyrH: pyrHVal,
        pyrBaseY: pyrBaseYVal,
        pyrApexY: pyrBaseYVal + pyrHVal,
        coreY: pyrBaseYVal + pyrHVal * 0.36,
        rCore: 0.105 * S,
        rRing1: 0.46 * S,
        rRing2: 0.56 * S,
        rRivet: 0.014 * S,
        rSat: 0.032 * S
    });

    const matFrame = makeMat('mat_prism_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_prism_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_prism_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPlinth = makeMat('mat_prism_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_prism_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.14,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false,
        renderOrder: 4, hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.06
    });
    const matGlow = makeMat('mat_prism_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matShardA = makeMat('mat_prism_shard_a', 'cloth_accent', {
        color: pal.shardA, roughness: 0.14, metalness: 0.22,
        dayEmissive: pal.shardA, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.shardA, nightEmissiveIntensity: 0.65
    });
    const matShardB = makeMat('mat_prism_shard_b', 'cloth_accent', {
        color: pal.shardB, roughness: 0.14, metalness: 0.22,
        dayEmissive: pal.shardB, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.shardB, nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crystal_prism;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_prism_frame) matByName.mat_prism_frame.color.set(p.frame);
        if (matByName.mat_prism_metal) matByName.mat_prism_metal.color.set(p.metal);
        if (matByName.mat_prism_brass) matByName.mat_prism_brass.color.set(p.brass);
        if (matByName.mat_prism_plinth) matByName.mat_prism_plinth.color.set(p.plinth);
        if (matByName.mat_prism_glass) matByName.mat_prism_glass.color.set(p.glass);
        if (matByName.mat_prism_shard_a) {
            matByName.mat_prism_shard_a.color.set(p.shardA);
            setDayEmissive(matByName.mat_prism_shard_a, p.shardA, 0.14);
            setNightEmissive(matByName.mat_prism_shard_a, p.shardA, 0.65);
        }
        if (matByName.mat_prism_shard_b) {
            matByName.mat_prism_shard_b.color.set(p.shardB);
            setDayEmissive(matByName.mat_prism_shard_b, p.shardB, 0.14);
            setNightEmissive(matByName.mat_prism_shard_b, p.shardB, 0.65);
        }
        if (matByName.mat_prism_glow) {
            matByName.mat_prism_glow.color.set(g);
            setDayEmissive(matByName.mat_prism_glow, g, 0.38);
            setNightEmissive(matByName.mat_prism_glow, g, 1.45);
        }
    });

    // 1. Optional Gallery Plinth + Mounted Front Plaque + Rear Telemetry Bay
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const collar = markNamedPart(makeMesh(
            'showcase_plinth_collar',
            makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.016 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        collar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.006 * S, 0);
        animGroup.add(collar);

        const ledStrip = makeMesh(
            'showcase_plinth_led_bar',
            makeRoundedBox(L.collarW * 0.42, 0.014 * S, 0.018 * S, 0.005 * S, 2, 2.4),
            matGlow,
            false
        );
        ledStrip.position.set(0, L.plinthH + L.collarH * 0.5 - 0.006 * S, L.collarW * 0.5 + 0.004 * S);
        animGroup.add(ledStrip);

        const footGeo = makeRoundedBox(0.115 * S, 0.028 * S, 0.115 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.40));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.098 * S, 0.044 * S, 0.012 * S, 2, 2.6),
            matBrass
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_prism_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.moveTo(64, 34);
            ctx2d.lineTo(100, 122);
            ctx2d.lineTo(28, 122);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('PRISM OPTICS', 124, 72, 356);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 22px monospace';
            ctx2d.fillText('IOR 1.52 · 45° TETRA', 124, 114, 356);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.30 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearBay = makeMesh(
            'showcase_plinth_rear_bay',
            makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.56, 0.042 * S, 0.024 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' }),
            matFrame
        );
        rearBay.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.012 * S);
        animGroup.add(rearBay);

        const inlayGeo = makeRoundedBox(0.022 * S, L.plinthH * 0.44, L.plinthD * 0.54, 0.006 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const inlay = makeMesh(`showcase_plinth_side_inlay_${sx > 0 ? 'l' : 'r'}`, inlayGeo, matBrass);
            inlay.position.set(sx * (L.plinthW * 0.5 + 0.003 * S), L.plinthH * 0.5, 0);
            animGroup.add(inlay);
        }
        inlayGeo.dispose();
    }

    // 2. Machined Optical Base Frame + Recessed Light Well + Corner Clamps
    const baseFrame = markNamedPart(makeMesh(
        'prism_base_frame',
        makeRoundedBox(L.baseW, L.baseH, L.baseW, 0.024 * S, 3, roleProfile.smoothness),
        matFrame
    ));
    baseFrame.position.set(0, L.baseBotY + L.baseH * 0.5, 0);
    animGroup.add(baseFrame);

    const baseStep = markNamedPart(makeMesh(
        'prism_base_step_trim',
        makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.014 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    baseStep.position.set(0, L.baseBotY + L.baseH + L.stepH * 0.5 - 0.008 * S, 0);
    animGroup.add(baseStep);

    const lightWell = makeMesh(
        'prism_base_recess',
        makeRecessedPanel(L.stepW * 0.66, 0.030 * S, L.stepW * 0.66, 0.028 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }),
        matPlinth
    );
    lightWell.position.set(0, L.pyrBaseY + 0.004 * S, 0);
    animGroup.add(lightWell);

    const emitterLens = makeMesh(
        'prism_emitter_lens',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.11 * S, 0.13 * S, 0.018 * S, 8, 1))),
        matGlow,
        false
    );
    emitterLens.position.set(0, L.pyrBaseY + 0.004 * S, 0);
    animGroup.add(emitterLens);

    const baseRearVent = makeMesh(
        'prism_base_rear_vent',
        makeRecessedPanel(L.baseW * 0.44, L.baseH * 0.54, 0.030 * S, 0.016 * S, 0.015 * S, 0.005 * S, { upAxis: '-z' }),
        matPlinth
    );
    baseRearVent.position.set(0, L.baseBotY + L.baseH * 0.5, -L.baseW * 0.5 + 0.008 * S);
    animGroup.add(baseRearVent);

    const tabGeo = makeRoundedBox(0.032 * S, L.baseH * 0.48, 0.16 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const sideTab = makeMesh(`prism_side_tab_${sx > 0 ? 'l' : 'r'}`, tabGeo, matBrass);
        sideTab.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.baseBotY + L.baseH * 0.5, 0);
        animGroup.add(sideTab);
    }
    tabGeo.dispose();

    const clampGeo = makeRoundedBox(0.082 * S, 0.072 * S, 0.082 * S, 0.014 * S, 2, 2.4);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const corners = [
        { tag: 'fl', sx: 1, sz: 1 },
        { tag: 'fr', sx: -1, sz: 1 },
        { tag: 'bl', sx: 1, sz: -1 },
        { tag: 'br', sx: -1, sz: -1 }
    ];
    for (const c of corners) {
        const cx = c.sx * (L.pyrSide * 0.5);
        const cz = c.sz * (L.pyrSide * 0.5);
        const clampMesh = makeMesh(`prism_corner_clamp_${c.tag}`, clampGeo, matBrass);
        clampMesh.position.set(cx * 0.98, L.pyrBaseY + 0.018 * S, cz * 0.98);
        clampMesh.rotation.y = Math.PI * 0.25;
        animGroup.add(clampMesh);

        const rivet = makeMesh(`prism_corner_rivet_${c.tag}`, rivetGeo, matMetal);
        rivet.position.set(cx * 1.04, L.pyrBaseY + 0.024 * S, cz * 1.04);
        animGroup.add(rivet);

        makeStrutBetween(
            `prism_edge_rib_${c.tag}`,
            [cx, L.pyrBaseY + 0.012 * S, cz],
            [c.sx * 0.008 * S, L.pyrApexY - 0.014 * S, c.sz * 0.008 * S],
            [0.015 * S, 0.010 * S],
            matMetal,
            { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
    }
    clampGeo.dispose();
    rivetGeo.dispose();

    // 3. Faceted Apex Capstone + Hero Glass Prism Pyramid Shell
    const apexCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.008 * S, 0.056 * S, 0.068 * S, 4, 1)));
    const apexCap = markNamedPart(makeMesh('prism_apex_cap', apexCapGeo, matBrass));
    apexCap.rotation.y = Math.PI * 0.25;
    apexCap.position.set(0, L.pyrApexY - 0.014 * S, 0);
    animGroup.add(apexCap);

    const glassGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.010 * S, L.rPyrBase, L.pyrH, 4, 1)));
    const glassPrism = markNamedPart(makeMesh('glass_prism_shell', glassGeo, matGlass, false));
    glassPrism.rotation.y = Math.PI * 0.25;
    glassPrism.position.set(0, L.pyrBaseY + L.pyrH * 0.5 - 0.008 * S, 0);
    animGroup.add(glassPrism);

    // 4. Levitating Internal Refractive Core & Spectrum Shards (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
    }));

    const coreCrystal = markNamedPart(makeMesh(
        'prism_core_crystal',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))),
        matGlow,
        false
    ));
    coreCrystal.scale.set(0.86, 1.32, 0.86);
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const coreCollar = makeMesh(
        'prism_core_collar',
        new THREE.TorusGeometry(L.rCore * 1.18, 0.012 * S, 8, 20),
        matBrass,
        false
    );
    coreCollar.rotation.x = Math.PI * 0.5;
    coreCollar.userData.allowFloat = true;
    corePivot.add(coreCollar);

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    const shardSpecs = [
        { tag: 'cyan', ang: 0, r: 0.145 * S, dy: 0.04 * S, mat: matGlow },
        { tag: 'magenta', ang: (Math.PI * 2) / 3, r: 0.145 * S, dy: -0.02 * S, mat: matShardA },
        { tag: 'amber', ang: (Math.PI * 4) / 3, r: 0.145 * S, dy: 0.02 * S, mat: matShardB }
    ];
    for (const sh of shardSpecs) {
        const shard = makeMesh(`prism_spectrum_shard_${sh.tag}`, shardGeo, sh.mat, false);
        shard.position.set(Math.cos(sh.ang) * sh.r, sh.dy, Math.sin(sh.ang) * sh.r);
        shard.scale.set(0.65, 1.65, 0.65);
        shard.rotation.set(0.35, sh.ang, -0.25);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // 5. Optional Orbiting Optical Gimbal Rings (ring_1_pivot, ring_2_pivot)
    if (orbitRingCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY + 0.04 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Tilt = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.44, 0, 0.24] });
        const ring1Mesh = makeMesh('prism_orbit_ring_1', new THREE.TorusGeometry(L.rRing1, 0.016 * S, 8, 28), matMetal);
        ring1Mesh.userData.allowFloat = true;
        ring1Tilt.add(ring1Mesh);

        const satGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSat, 0)));
        for (const sx of [-1, 1]) {
            const sat = makeMesh(`prism_ring1_node_${sx > 0 ? 'l' : 'r'}`, satGeo, matGlow, false);
            sat.position.set(sx * L.rRing1, 0, 0);
            sat.userData.allowFloat = true;
            ring1Tilt.add(sat);
        }
        satGeo.dispose();
    }

    if (orbitRingCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY + 0.06 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Tilt = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [-0.38, 0.20, -0.30] });
        const ring2Mesh = makeMesh('prism_orbit_ring_2', new THREE.TorusGeometry(L.rRing2, 0.013 * S, 8, 32), matBrass);
        ring2Mesh.userData.allowFloat = true;
        ring2Tilt.add(ring2Mesh);

        const satGeo2 = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSat * 0.85, 0)));
        for (const sz of [-1, 1]) {
            const sat2 = makeMesh(`prism_ring2_node_${sz > 0 ? 'f' : 'b'}`, satGeo2, matShardA, false);
            sat2.position.set(0, sz * L.rRing2, 0);
            sat2.userData.allowFloat = true;
            ring2Tilt.add(sat2);
        }
        satGeo2.dispose();
    }

    // 6. Standard Showcase Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.pyrApexY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_prism_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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