// Asset: ui_search_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi 3D search magnifying glass showcase icon with 3-layer beveled lens,
// contoured rubber grip, optional pedestal + telemetry plaque, and orbiting scan ring.

export const meta = {
    id: 'ui_search_icon',
    name: '3D Search Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'search', 'magnifying_glass', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'midnight_slate', 'emerald_mint', 'coral_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'SaaS Cobalt Search',
            values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.18, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Mint Minimal',
            values: { colorway: 'emerald_mint', accentColor: '', extrudeDepth: 0.14, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Coral Studio',
            values: { colorway: 'coral_studio', accentColor: '', extrudeDepth: 0.26, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Scan',
            values: { colorway: 'midnight_slate', accentColor: '#00E5FF', extrudeDepth: 0.20, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Slate Pedestal',
            values: { colorway: 'midnight_slate', accentColor: '#FF9E2C', extrudeDepth: 0.22, hasPedestal: true, hasOrbitRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ui_settings_gear_icon', 'ui_notification_bell_icon', 'ui_cloud_sync_icon', 'ui_shield_verify_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'midnight_slate', 'emerald_mint', 'coral_studio'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { frame: '#2F6FD6', metal: '#B8C4D0', grip: '#252A34', plinth: '#222730', glass: '#8FD3F4', glow: '#00E5FF' },
        midnight_slate: { frame: '#3A414A', metal: '#D4A24C', grip: '#1D222B', plinth: '#1A1E26', glass: '#9CE0FF', glow: '#FF9E2C' },
        emerald_mint: { frame: '#3B8C5A', metal: '#DCE4EC', grip: '#24302C', plinth: '#1E2825', glass: '#A2F0DC', glow: '#3FB950' },
        coral_studio: { frame: '#C93B4B', metal: '#E8D6B5', grip: '#2D2528', plinth: '#262024', glass: '#FFD3C9', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH: 0.15 * S,
        plinthD: 0.54 * S,
        rimD: extrudeDepth * S,
        rLensOuter: 0.34 * S,
        rLensInner: 0.235 * S,
        lensX: -0.095 * S,
        lensY: 0.105 * S,
        handleLen: 0.44 * S,
        rHandleTop: 0.056 * S,
        rHandleMid: 0.068 * S,
        rHandleBot: 0.058 * S,
        rOrbit: 0.45 * S,
        iconCenterY: hasPedestal ? 0.68 * S : 0
    });

    const matFrame = makeMat('mat_search_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.36, metalness: 0.10, hdrClearcoat: 0.68, hdrClearcoatRoughness: 0.14
    });
    const matMetal = makeMat('mat_search_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_search_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matPlinth = makeMat('mat_search_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_search_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_search_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_search_frame) matByName.mat_search_frame.color.set(p.frame);
        if (matByName.mat_search_metal) matByName.mat_search_metal.color.set(p.metal);
        if (matByName.mat_search_grip) matByName.mat_search_grip.color.set(p.grip);
        if (matByName.mat_search_plinth) matByName.mat_search_plinth.color.set(p.plinth);
        if (matByName.mat_search_glass) matByName.mat_search_glass.color.set(p.glass);
        if (matByName.mat_search_glow) {
            matByName.mat_search_glow.color.set(g);
            setDayEmissive(matByName.mat_search_glow, g, 0.38);
            setNightEmissive(matByName.mat_search_glow, g, 1.55);
        }
    });

    const makeCirclePts = (radius, count, cw = false) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2 * (cw ? -1 : 1);
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const iconGroup = makeGroup('search_icon_assembly');
    iconGroup.position.set(0, L.iconCenterY, 0);
    animGroup.add(iconGroup);

    const lensGroup = makeGroup('search_lens_group');
    lensGroup.position.set(L.lensX, L.lensY, 0);
    iconGroup.add(lensGroup);

    // Primary 3-layer beveled lens rim with front/rear stepped bezels
    const outerRimGeo = makeBeveledExtrude(makeCirclePts(L.rLensOuter, 36, false), L.rimD, 0.022 * S, {
        holes: [makeCirclePts(L.rLensInner, 32, true)],
        bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.14
    });
    const outerRim = markNamedPart(makeMesh('search_lens_outer_rim', outerRimGeo, matFrame));
    lensGroup.add(outerRim);

    const frontBezelGeo = makeBeveledExtrude(makeCirclePts(L.rLensInner + 0.052 * S, 32, false), 0.024 * S, 0.007 * S, {
        holes: [makeCirclePts(L.rLensInner - 0.004 * S, 28, true)],
        bevelSegments: 2, smoothBevel: true
    });
    const frontBezel = markNamedPart(makeMesh('search_lens_bezel_front', frontBezelGeo, matMetal));
    frontBezel.position.z = L.rimD * 0.5 + 0.010 * S;
    lensGroup.add(frontBezel);

    const rearBezelGeo = makeBeveledExtrude(makeCirclePts(L.rLensInner + 0.058 * S, 32, false), 0.026 * S, 0.007 * S, {
        holes: [makeCirclePts(L.rLensInner - 0.004 * S, 28, true)],
        bevelSegments: 2, smoothBevel: true
    });
    const rearBezel = markNamedPart(makeMesh('search_lens_bezel_rear', rearBezelGeo, matMetal));
    rearBezel.position.z = -L.rimD * 0.5 - 0.010 * S;
    lensGroup.add(rearBezel);

    const innerBarrelGeo = makeBeveledExtrude(makeCirclePts(L.rLensInner + 0.012 * S, 28, false), L.rimD * 0.86, 0.004 * S, {
        holes: [makeCirclePts(L.rLensInner - 0.016 * S, 28, true)],
        bevelSegments: 1, smoothBevel: true
    });
    const innerBarrel = makeMesh('search_lens_inner_barrel', innerBarrelGeo, matGrip);
    lensGroup.add(innerBarrel);

    // Watertight double-convex optical glass lens
    const lensHalfT = Math.min(L.rimD * 0.30, 0.052 * S);
    const rGlass = L.rLensInner - 0.008 * S;
    const glassGeo = makeLatheProfile([
        [0, -lensHalfT],
        [rGlass * 0.45, -lensHalfT * 0.86],
        [rGlass * 0.82, -lensHalfT * 0.48],
        [rGlass, -0.008 * S],
        [rGlass, 0.008 * S],
        [rGlass * 0.82, lensHalfT * 0.48],
        [rGlass * 0.45, lensHalfT * 0.86],
        [0, lensHalfT]
    ], 28);
    const glassMesh = markNamedPart(makeMesh('search_lens_glass', glassGeo, matGlass, false));
    glassMesh.rotation.x = Math.PI * 0.5;
    lensGroup.add(glassMesh);

    // Iconic curved specular glint highlight on front glass quadrant
    const glintPts = [];
    for (let i = 0; i <= 6; i++) {
        const a = (112 + i * 7.5) * (Math.PI / 180);
        const rG = rGlass * 0.68;
        glintPts.push([Math.cos(a) * rG, Math.sin(a) * rG, lensHalfT * 0.72 + 0.006 * S]);
    }
    const glintMesh = makeMesh('search_lens_glint_arc', makeTaperedTube(glintPts, [0.006 * S, 0.015 * S, 0.015 * S, 0.006 * S], 12, 8), matGlow, false);
    glintMesh.userData.allowFloat = true;
    lensGroup.add(glintMesh);

    // Floating energy core & reticle ticks inside lens cavity
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.lensX, L.iconCenterY + L.lensY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
    }));
    const coreDiamond = makeMesh('search_core_diamond', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0))), matGlow, false);
    coreDiamond.userData.allowFloat = true;
    corePivot.add(coreDiamond);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rTick = 0.115 * S;
        const tick = makeMesh(`search_reticle_tick_${i}`, makeRoundedBox(0.042 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.5), matGlow, false);
        tick.position.set(Math.cos(ang) * rTick, Math.sin(ang) * rTick, 0);
        tick.rotation.z = ang + Math.PI * 0.5;
        tick.userData.allowFloat = true;
        corePivot.add(tick);
    }

    // Cardinal optical alignment lugs around outer rim
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const lug = makeMesh(`search_rim_lug_${i}`, makeRoundedBox(0.044 * S, 0.036 * S, L.rimD * 0.62, 0.009 * S, 2, roleProfile.smoothness), matMetal);
        lug.position.set(Math.cos(ang) * (L.rLensOuter - 0.002 * S), Math.sin(ang) * (L.rLensOuter - 0.002 * S), 0);
        lug.rotation.z = ang;
        lensGroup.add(lug);
    }

    // Side tactile focus button + status LED opposite the handle (+135 deg)
    const btnAng = Math.PI * 0.75;
    const btnGroup = makeGroup('search_focus_button_group');
    btnGroup.position.set(Math.cos(btnAng) * (L.rLensOuter - 0.010 * S), Math.sin(btnAng) * (L.rLensOuter - 0.010 * S), 0);
    btnGroup.rotation.z = btnAng - Math.PI * 0.5;
    lensGroup.add(btnGroup);
    const btnBase = makeMesh('search_focus_btn_base', makeRoundedBox(0.095 * S, 0.038 * S, L.rimD * 0.54, 0.010 * S, 2, 2.5), matGrip);
    btnBase.position.y = 0.012 * S;
    const btnCap = markNamedPart(makeMesh('search_focus_btn_cap', makeRoundedBox(0.068 * S, 0.032 * S, L.rimD * 0.36, 0.009 * S, 2, 2.6), matMetal));
    btnCap.position.y = 0.036 * S;
    const btnLed = makeMesh('search_focus_led', makeRoundedBox(0.026 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.4), matGlow, false);
    btnLed.position.set(0, 0.050 * S, 0);
    btnGroup.add(btnBase, btnCap, btnLed);

    // Back-3/4 optical calibration plate & recessed vent slots
    const rearCalPlate = markNamedPart(makeMesh('search_rear_cal_plate', makeRoundedBox(0.14 * S, 0.068 * S, 0.026 * S, 0.008 * S, 2, 2.5), matGrip));
    rearCalPlate.position.set(0, L.rLensInner + 0.052 * S, -L.rimD * 0.5 - 0.014 * S);
    lensGroup.add(rearCalPlate);
    for (let i = 0; i < 2; i++) {
        const slot = makeMesh(`search_rear_vent_slot_${i}`, makeRoundedBox(0.088 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.2), matMetal);
        slot.position.set(0, L.rLensInner + (0.042 + i * 0.020) * S, -L.rimD * 0.5 - 0.024 * S);
        lensGroup.add(slot);
    }

    // Sculpted ergonomic handle extending down-right (+X, -Y) at 45 deg
    const handleGroup = makeGroup('search_handle_group');
    const handleAng = -Math.PI * 0.25;
    handleGroup.position.set(
        Math.cos(handleAng) * (L.rLensOuter - 0.024 * S),
        Math.sin(handleAng) * (L.rLensOuter - 0.024 * S),
        0
    );
    handleGroup.rotation.z = Math.PI * 0.25;
    lensGroup.add(handleGroup);

    const neckGeo = makeLatheProfile([
        [0, 0.020 * S],
        [L.rHandleTop * 1.18, 0.020 * S],
        [L.rHandleTop * 1.22, -0.020 * S],
        [L.rHandleTop * 0.94, -0.042 * S],
        [L.rHandleTop * 0.92, -0.085 * S],
        [0, -0.085 * S]
    ], 20);
    const handleNeck = markNamedPart(makeMesh('search_handle_neck', neckGeo, matMetal));
    handleGroup.add(handleNeck);

    const ringTopGeo = makeLatheProfile([
        [0, -0.078 * S],
        [L.rHandleTop * 1.14, -0.078 * S],
        [L.rHandleTop * 1.18, -0.094 * S],
        [L.rHandleTop * 1.14, -0.110 * S],
        [0, -0.110 * S]
    ], 20);
    const handleRingTop = makeMesh('search_handle_ring_top', ringTopGeo, matGlow, false);
    handleGroup.add(handleRingTop);

    const gripTopY = -0.102 * S;
    const gripBotY = -L.handleLen + 0.048 * S;
    const gripMidY = (gripTopY + gripBotY) * 0.5;
    const gripGeo = makeLatheProfile([
        [0, gripTopY],
        [L.rHandleTop * 1.04, gripTopY],
        [L.rHandleMid * 1.02, gripTopY - 0.055 * S],
        [L.rHandleMid * 1.10, gripMidY],
        [L.rHandleMid * 1.04, gripBotY + 0.050 * S],
        [L.rHandleBot, gripBotY],
        [0, gripBotY]
    ], 24);
    const handleGrip = markNamedPart(makeMesh('search_handle_grip', gripGeo, matGrip));
    handleGroup.add(handleGrip);

    for (let i = 0; i < 3; i++) {
        const ry = gripTopY - (0.072 + i * 0.068) * S;
        const ribGeo = makeLatheProfile([
            [0, ry + 0.011 * S],
            [L.rHandleMid * 1.13, ry + 0.008 * S],
            [L.rHandleMid * 1.16, ry],
            [L.rHandleMid * 1.13, ry - 0.008 * S],
            [0, ry - 0.011 * S]
        ], 20);
        handleGroup.add(makeMesh(`search_handle_rib_${i}`, ribGeo, matMetal));
    }

    for (const [idx, sz] of [1, -1].entries()) {
        const inlay = makeMesh(
            idx === 0 ? 'search_handle_inlay_f' : 'search_handle_inlay_b',
            makeRoundedBox(0.028 * S, 0.16 * S, 0.022 * S, 0.007 * S, 2, 2.5),
            matFrame
        );
        inlay.position.set(0, gripMidY, sz * (L.rHandleMid * 0.98));
        handleGroup.add(inlay);
    }

    const pommelGeo = makeLatheProfile([
        [0, gripBotY + 0.010 * S],
        [L.rHandleBot * 1.06, gripBotY + 0.010 * S],
        [L.rHandleBot * 1.08, gripBotY - 0.018 * S],
        [L.rHandleBot * 0.82, gripBotY - 0.044 * S],
        [L.rHandleBot * 0.42, gripBotY - 0.056 * S],
        [0, gripBotY - 0.058 * S]
    ], 20);
    const handlePommel = markNamedPart(makeMesh('search_handle_pommel', pommelGeo, matMetal));
    handleGroup.add(handlePommel);

    const lanyardRing = makeMesh('search_handle_lanyard_ring', new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 18), matMetal);
    lanyardRing.position.set(0, gripBotY - 0.068 * S, 0);
    handleGroup.add(lanyardRing);

    // Optional orbiting telemetry ring & scan nodes
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [L.lensX, L.iconCenterY + L.lensY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringHolder = makeGroup('search_orbit_tilted');
        ringHolder.rotation.set(0.52, 0, -0.32);
        ringPivot.add(ringHolder);

        const orbitMesh = makeMesh('search_orbit_ring', new THREE.TorusGeometry(L.rOrbit, 0.016 * S, 8, 32), matMetal);
        orbitMesh.userData.allowFloat = true;
        ringHolder.add(orbitMesh);

        for (let i = 0; i < 2; i++) {
            const ang = i * Math.PI + 0.4;
            const node = makeMesh(`search_orbit_node_${i}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))), matGlow, false);
            node.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0);
            node.userData.allowFloat = true;
            ringHolder.add(node);
        }
    }

    // Optional showcase pedestal, feet, rear port, cradle strut & front search plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5 + 0.022 * S, 0);
        animGroup.add(plinth);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(
                    `showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness),
                    matMetal
                );
                foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.35 * S, 0.094 * S, 0.040 * S, 0.011 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_search_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F141D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.strokeStyle = '#FFFFFF';
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.arc(68, h * 0.5 - 4, 24, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(86, h * 0.5 + 14);
            ctx2d.lineTo(106, h * 0.5 + 34);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SEARCH', 132, h * 0.5, w - 190);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(w - 44, h * 0.28, 10, h * 0.44);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.30 * S, 0.070 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearPort = makeMesh('showcase_plinth_rear_port', makeRecessedPanel(0.24 * S, 0.072 * S, 0.032 * S, 0.014 * S, 0.016 * S, 0.005 * S), matMetal);
        rearPort.rotation.y = Math.PI;
        rearPort.position.set(0, L.plinthH * 0.5 + 0.022 * S, -L.plinthD * 0.5 - 0.006 * S);
        animGroup.add(rearPort);

        const plinthTopY = L.plinthH + 0.022 * S;
        const cradleCollar = makeMesh('showcase_cradle_base', makeRoundedBox(0.20 * S, 0.038 * S, 0.18 * S, 0.012 * S, 2, 2.5), matMetal);
        cradleCollar.position.set(0, plinthTopY + 0.012 * S, 0);
        animGroup.add(cradleCollar);

        const strutTopX = L.lensX + Math.cos(-Math.PI * 0.38) * (L.rLensOuter - 0.020 * S);
        const strutTopY = L.iconCenterY + L.lensY + Math.sin(-Math.PI * 0.38) * (L.rLensOuter - 0.020 * S);
        makeStrutBetween('showcase_cradle_strut', [0, plinthTopY + 0.014 * S, 0], [strutTopX, strutTopY, 0], [0.038 * S, 0.030 * S], matMetal, {
            embed: 0.024 * S, radialSeg: 14, parent: animGroup
        });
    }

    addSocket('label_anchor', animGroup, [0, L.iconCenterY + L.lensY + L.rLensOuter + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_search_icon_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}