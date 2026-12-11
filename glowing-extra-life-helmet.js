// Asset: glowing_extra_life_helmet | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi arcade 1-UP extra life helmet power-up with conformal visor, forehead energy core, rear power pack, and optional orbiting halo ring.
// Rig: handheld_showcase | Core: core_pivot, ring_1_pivot | Socket: pickup_center (provides: pickup)

export const meta = {
    id: 'glowing_extra_life_helmet',
    name: 'Glowing Extra Life Helmet',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'extra_life_powerup'],
    sceneTags: ['powerup', 'pickup', 'extra_life', '1up', 'helmet', 'arcade', 'glowing', 'retro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crestHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcade 1-UP Hero', values: { rarity: 'epic', accentColor: '', crestHeight: 1.0, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Cobalt Helm', values: { rarity: 'rare', accentColor: '', crestHeight: 0.75, hasOrbitRing: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Champion 1-UP', values: { rarity: 'legendary', accentColor: '', crestHeight: 1.35, hasOrbitRing: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Neon Night Overdrive', values: { rarity: 'epic', accentColor: '#00E5FF', crestHeight: 1.15, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Crimson Helm', values: { rarity: 'legendary', accentColor: '#FF3B6B', crestHeight: 1.20, hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['glowing_star_invincibility_orb', 'arcade_shield_battery_cell', 'retro_heart_container_capsule', 'turbo_speed_boot_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeFaceted,
        makeHelmetShell, makeHelmetVisor,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crestHeight = clamp(options.crestHeight, 0.75, 1.35, 1.0);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, crestHeight, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { shell: '#2F6FD6', trim: '#343D4B', metal: '#B8C4D0', glow: '#00E5FF', visorTint: '#7DD9FF', visorBack: '#1B2D4A' },
        epic: { shell: '#3B8C5A', trim: '#2E3642', metal: '#D4A24C', glow: '#38F29A', visorTint: '#88F5C8', visorBack: '#163329' },
        legendary: { shell: '#C93B4B', trim: '#2D303A', metal: '#E6B84C', glow: '#FF9E2C', visorTint: '#FFD28A', visorBack: '#3A1C24' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const headH = 0.255 * S;
    const plinthH = 0.068 * S;
    const collarH = 0.036 * S;
    const helmCenterY = plinthH + collarH + headH * 0.35;

    const L = strictLayout({
        S,
        headH,
        plinthH,
        collarH,
        helmCenterY,
        rPlinth: 0.148 * S,
        rCollar: 0.098 * S,
        rHelmApprox: headH * 0.56,
        rEarPod: 0.044 * S,
        earX: headH * 0.51,
        rOrbit: 0.238 * S,
        crestExtraH: (crestHeight - 1.0) * 0.038 * S,
        crestScale: crestHeight,
        hasOrbitRing
    });

    const matShell = makeMat('mat_helmet_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.36,
        metalness: 0.06,
        clearcoat: 0.35,
        clearcoatRoughness: 0.22,
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matPlinth = makeMat('mat_plinth_body', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.74,
        metalness: 0.08,
        microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_gasket_rubber', 'cloth_accent', {
        color: '#262B33',
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matHardware = makeMat('mat_helmet_hardware', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matVisorInner = makeMat('mat_visor_inner', 'secondary_trim', {
        color: pal.visorBack,
        roughness: 0.18,
        metalness: 0.28
    });
    const matVisorGlass = makeMat('mat_visor_glass', 'glass_clear', {
        color: pal.visorTint,
        roughness: 0.08,
        metalness: 0.14,
        transparent: true,
        opacity: 0.44,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matCore = makeMat('mat_helmet_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        aoAxis: 'uniform',
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDecal1Up = makeCanvasDecal('mat_decal_1up', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#18202C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = '900 108px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1-UP', w * 0.5, h * 0.54, w - 44);
    }, {
        width: 256,
        height: 128,
        roughness: 0.25,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.95 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_helmet_shell) matByName.mat_helmet_shell.color.set(p.shell);
        if (matByName.mat_plinth_body) matByName.mat_plinth_body.color.set(p.trim);
        if (matByName.mat_helmet_hardware) matByName.mat_helmet_hardware.color.set(p.metal);
        if (matByName.mat_visor_glass) matByName.mat_visor_glass.color.set(p.visorTint);
        if (matByName.mat_visor_inner) matByName.mat_visor_inner.color.set(p.visorBack);
        if (matByName.mat_helmet_core) {
            matByName.mat_helmet_core.color.set(g);
            setDayEmissive(matByName.mat_helmet_core, g, 0.55);
            setNightEmissive(matByName.mat_helmet_core, g, 1.55);
        }
        if (matByName.mat_decal_1up) {
            setDayEmissive(matByName.mat_decal_1up, g, 0.28);
            setNightEmissive(matByName.mat_decal_1up, g, 0.95);
        }
    });

    // ---- 1. Grounded Power-Up Emitter Plinth & Neck Collar ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, 0.012 * S],
        [L.rPlinth * 0.96, L.plinthH * 0.62],
        [L.rPlinth * 0.80, L.plinthH],
        [0, L.plinthH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('plinth_base', plinthGeo, matPlinth)));
    plinthGeo.dispose();

    const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.72, L.plinthH - 0.008 * S],
        [L.rPlinth * 0.85, L.plinthH - 0.006 * S],
        [L.rPlinth * 0.85, L.plinthH + 0.010 * S],
        [L.rPlinth * 0.68, L.plinthH + 0.012 * S]
    ], 16));
    animGroup.add(makeMesh('plinth_trim_ring', plinthTrimGeo, matHardware));
    plinthTrimGeo.dispose();

    const plinthGlowGeo = makeLatheProfile([
        [0, L.plinthH + 0.004 * S],
        [L.rPlinth * 0.66, L.plinthH + 0.004 * S],
        [L.rPlinth * 0.66, L.plinthH + 0.014 * S],
        [0, L.plinthH + 0.014 * S]
    ], 16);
    animGroup.add(makeMesh('plinth_emitter_pad', plinthGlowGeo, matCore, false));
    plinthGlowGeo.dispose();

    const footGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.044 * S, 0.006 * S, 2, 2.3);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matRubber);
        foot.position.set(Math.cos(ang) * L.rPlinth * 0.84, 0.011 * S, Math.sin(ang) * L.rPlinth * 0.84);
        foot.rotation.y = -ang;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.018 * S, 0.004 * S, 2, 2.2));
    const plaqueMesh = markNamedPart(makeMesh('plinth_1up_plaque', plaqueGeo, matHardware));
    plaqueMesh.position.set(0, L.plinthH * 0.48, L.rPlinth * 0.94);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('decal_1up_plaque', plaqueMesh, matDecal1Up, [0.074 * S, 0.034 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const collarGeo = makeLatheProfile([
        [0, L.plinthH + 0.006 * S],
        [L.rCollar * 0.92, L.plinthH + 0.006 * S],
        [L.rCollar, L.plinthH + L.collarH * 0.55],
        [L.rCollar * 0.88, L.plinthH + L.collarH + 0.022 * S],
        [0, L.plinthH + L.collarH + 0.022 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('helmet_neck_collar', collarGeo, matRubber)));
    collarGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        makeStrutBetween(
            `emitter_prong_${i + 1}`,
            [c * L.rPlinth * 0.78, L.plinthH + 0.002 * S, s * L.rPlinth * 0.78],
            [c * L.rCollar * 0.92, L.plinthH + L.collarH + 0.016 * S, s * L.rCollar * 0.92],
            [0.012 * S, 0.009 * S],
            matHardware,
            { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // ---- 2. Conformal Helmet Shell & Dual-Layer Visor ----
    const helmCfg = {
        style: 'eva_helmet',
        expand: 0.018 * S,
        crownExpand: 0.022 * S,
        sideExpand: 0.016 * S,
        backExpand: 0.018 * S,
        wallThick: 0.014 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 30,
        faceBotElevDeg: -18,
        aperturePower: 2.6,
        rimBevel: 0.004 * S,
        crownRidge: 0.008 * S,
        segA: 28,
        segR: 16
    };

    const innerCoreGeo = new THREE.SphereGeometry(L.headH * 0.44, 16, 12);
    const innerCoreMesh = makeMesh('helmet_inner_core', innerCoreGeo, matRubber);
    innerCoreMesh.position.set(0, L.helmCenterY, 0);
    animGroup.add(innerCoreMesh);
    innerCoreGeo.dispose();

    const shellGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg));
    const shellMesh = markNamedPart(makeMesh('helmet_outer_shell', shellGeo, matShell));
    shellMesh.position.set(0, L.helmCenterY, 0);
    animGroup.add(shellMesh);
    shellGeo.dispose();

    const visorInnerGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'eva_dome',
        visorThick: 0.005 * S,
        domeBulge: 0.002 * S,
        seatInset: 0.010 * S
    });
    const visorInnerMesh = makeMesh('helmet_visor_backing', visorInnerGeo, matVisorInner);
    visorInnerMesh.position.set(0, L.helmCenterY, 0);
    animGroup.add(visorInnerMesh);
    visorInnerGeo.dispose();

    const visorGlassGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'eva_dome',
        visorThick: 0.007 * S,
        domeBulge: 0.014 * S,
        seatInset: 0.002 * S
    });
    const visorGlassMesh = markNamedPart(makeMesh('helmet_visor_glass', visorGlassGeo, matVisorGlass, false));
    visorGlassMesh.position.set(0, L.helmCenterY, 0);
    animGroup.add(visorGlassMesh);
    visorGlassGeo.dispose();

    // ---- 3. Crown Crest Fin & Forehead Energy Core (core_pivot) ----
    const crestPts = [
        [0.088 * S, 0.086 * S],
        [0.056 * S, (0.146 * S) + L.crestExtraH * 0.75],
        [-0.012 * S, (0.166 * S) + L.crestExtraH],
        [-0.106 * S, (0.144 * S) + L.crestExtraH * 0.85],
        [-0.142 * S, 0.082 * S],
        [-0.105 * S, 0.052 * S],
        [0.055 * S, 0.068 * S]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.028 * S, 0.006 * S, {
        axis: 'x',
        cornerRadius: 0.010 * S,
        bevelSegments: 2
    }));
    const crestMesh = markNamedPart(makeMesh('helmet_crown_crest', crestGeo, matHardware));
    crestMesh.position.set(0, L.helmCenterY, 0);
    animGroup.add(crestMesh);
    crestGeo.dispose();

    const spinePts = [
        [0, L.helmCenterY + 0.132 * S + L.crestExtraH * 0.65, 0.058 * S],
        [0, L.helmCenterY + 0.162 * S + L.crestExtraH, -0.010 * S],
        [0, L.helmCenterY + 0.142 * S + L.crestExtraH * 0.85, -0.100 * S]
    ];
    const spineGeo = makeTaperedTube(spinePts, [0.007 * S, 0.009 * S, 0.006 * S], 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
    animGroup.add(makeMesh('helmet_crest_glow_spine', spineGeo, matCore, false));
    spineGeo.dispose();

    const coreY = L.helmCenterY + L.headH * 0.34;
    const coreZ = L.headH * 0.455;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [0.028 * S, -0.012 * S],
        [0.032 * S, 0.006 * S],
        [0.022 * S, 0.014 * S],
        [0, 0.014 * S]
    ], 12));
    const bezelMesh = makeMesh('forehead_core_bezel', bezelGeo, matHardware);
    bezelMesh.position.set(0, coreY, coreZ);
    bezelMesh.rotation.x = Math.PI * 0.5 - 0.36;
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY + 0.005 * S, coreZ + 0.014 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const coreOffset = makeOffsetGroup(corePivot, 'core_offset', { rot: [-0.36, 0, 0] });
    const gemRawGeo = new THREE.OctahedronGeometry(0.022 * S, 0);
    gemRawGeo.scale(0.95, 1.15, 0.65);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo));
    coreOffset.add(markNamedPart(makeMesh('forehead_life_gem', gemGeo, matCore, false)));
    gemGeo.dispose();

    // ---- 4. Sculpted Ear Pods, Side Winglets & Asymmetric Comms Antenna ----
    const earPodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [L.rEarPod * 1.05, -0.014 * S],
        [L.rEarPod, 0.018 * S],
        [L.rEarPod * 0.80, 0.030 * S],
        [0, 0.030 * S]
    ], 16));
    const earLensGeo = makeLatheProfile([
        [0, 0.024 * S],
        [L.rEarPod * 0.56, 0.024 * S],
        [L.rEarPod * 0.44, 0.035 * S],
        [0, 0.036 * S]
    ], 14);
    const wingPts = [
        [0.012 * S, -0.018 * S],
        [0.020 * S, 0.020 * S],
        [-0.072 * S, (0.056 * S) + L.crestExtraH * 0.45],
        [-0.088 * S, 0.028 * S],
        [-0.032 * S, -0.020 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.014 * S, 0.003 * S, {
        axis: 'x',
        cornerRadius: 0.005 * S,
        bevelSegments: 2
    }));

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const pod = markNamedPart(makeMesh(`ear_pod_${side}`, earPodGeo, matHardware));
        pod.position.set(sgn * L.earX, L.helmCenterY - 0.008 * S, -0.006 * S);
        pod.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(pod);

        const lens = makeMesh(`ear_lens_${side}`, earLensGeo, matCore, false);
        lens.position.set(sgn * L.earX, L.helmCenterY - 0.008 * S, -0.006 * S);
        lens.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(lens);

        const wing = makeMesh(`ear_wing_${side}`, wingGeo, matShell);
        wing.position.set(sgn * (L.earX + 0.022 * S), L.helmCenterY + 0.006 * S, -0.018 * S);
        wing.rotation.y = sgn * 0.16;
        animGroup.add(wing);
    }
    earPodGeo.dispose();
    earLensGeo.dispose();
    wingGeo.dispose();

    const antPts = [
        [L.earX + 0.018 * S, L.helmCenterY + 0.024 * S, -0.014 * S],
        [L.earX + 0.028 * S, L.helmCenterY + 0.105 * S + L.crestExtraH * 0.5, -0.036 * S],
        [L.earX + 0.034 * S, L.helmCenterY + 0.155 * S + L.crestExtraH * 0.7, -0.056 * S]
    ];
    const antGeo = makeTaperedTube(antPts, [0.006 * S, 0.004 * S, 0.003 * S], 10, 8);
    animGroup.add(markNamedPart(makeMesh('comms_antenna_l', antGeo, matHardware)));
    antGeo.dispose();

    const antTipGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
    const antTip = makeMesh('comms_antenna_tip_l', antTipGeo, matCore, false);
    antTip.position.set(L.earX + 0.034 * S, L.helmCenterY + 0.157 * S + L.crestExtraH * 0.7, -0.056 * S);
    animGroup.add(antTip);
    antTipGeo.dispose();

    // ---- 5. Back-3/4 Detail: Rear Life-Cell Power Pack & Charge Bars ----
    const packGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.118 * S, 0.096 * S, 0.044 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }));
    const packMesh = markNamedPart(makeMesh('rear_power_pack', packGeo, matPlinth));
    packMesh.position.set(0, L.helmCenterY - 0.012 * S, -(L.headH * 0.50));
    animGroup.add(packMesh);
    packGeo.dispose();

    const barGeo = makeRoundedBox(0.070 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const bar = makeMesh(`rear_charge_bar_${i + 1}`, barGeo, matCore, false);
        bar.position.set(0, L.helmCenterY - 0.034 * S + i * 0.022 * S, -(L.headH * 0.50 + 0.016 * S));
        animGroup.add(bar);
    }
    barGeo.dispose();

    const rearFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.072 * S, 0.028 * S, 0.004 * S, 2, 2.3));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const fin = makeMesh(`rear_heatsink_fin_${side}`, rearFinGeo, matHardware);
        fin.position.set(sgn * 0.068 * S, L.helmCenterY - 0.012 * S, -(L.headH * 0.49));
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    // ---- 6. Optional Structure Knob: Orbiting Energy Halo Ring & Star Pips ----
    if (L.hasOrbitRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.helmCenterY + 0.008 * S, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 22, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.22, 0, -0.16] });

        const ringPts = [];
        const ringSamples = 28;
        for (let i = 0; i < ringSamples; i++) {
            const a = (i / ringSamples) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit]);
        }
        const haloGeo = makeTaperedTube(ringPts, 0.0065 * S, 36, 8, { closed: true, profile: 'round' });
        const haloMesh = markNamedPart(makeMesh('orbit_halo_ring', haloGeo, matCore, false));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const pipRawGeo = new THREE.OctahedronGeometry(0.014 * S, 0);
        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(pipRawGeo));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const pip = makeMesh(`orbit_star_pip_${i + 1}`, pipGeo, matHardware, false);
            pip.position.set(Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit);
            pip.userData.allowFloat = true;
            ringOffset.add(pip);
        }
        pipGeo.dispose();
    }

    // ---- 7. Standard Pickup Socket & Analytical Collider ----
    addSocket('pickup_center', animGroup, [0, L.helmCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_helmet_pickup', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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