// Asset: lens_camera_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Role: Apple-Minimal / Vinyl-Chibi 3D Optical Camera Icon (web3d_showcase · handheld_showcase)
export const meta = {
    id: 'lens_camera_icon',
    name: 'Lens Camera 3D Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'optical_lens'],
    sceneTags: ['ui', 'icon', 'camera', 'lens', 'photography', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_graphite', options: ['studio_graphite', 'polar_silver', 'vintage_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lensDepth: { type: 'number', group: 'proportion', default: 0.26, min: 0.18, max: 0.38, step: 0.02 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasLensHood: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Studio Graphite Hero',
            values: { colorway: 'studio_graphite', accentColor: '', lensDepth: 0.26, hasPedestal: true, hasLensHood: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Pancake Icon',
            values: { colorway: 'polar_silver', accentColor: '', lensDepth: 0.18, hasPedestal: false, hasLensHood: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Vintage Telephoto',
            values: { colorway: 'vintage_cream', accentColor: '', lensDepth: 0.38, hasPedestal: true, hasLensHood: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Studio Capture',
            values: { colorway: 'studio_graphite', accentColor: '#00E5FF', lensDepth: 0.28, hasPedestal: true, hasLensHood: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Polar Silver Prime',
            values: { colorway: 'polar_silver', accentColor: '#FF9E2C', lensDepth: 0.32, hasPedestal: true, hasLensHood: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mic_podcast_icon', 'cloud_sync_icon', 'bell_alert_icon', 'compass_nav_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeCogPoints,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_graphite', 'polar_silver', 'vintage_cream'], 'studio_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lensDepth = clamp(options.lensDepth, 0.18, 0.38, 0.26);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasLensHood = options.hasLensHood !== undefined ? Boolean(options.hasLensHood) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, lensDepth, hasPedestal, hasLensHood, nightMode, scale: S });

    const PALETTES = {
        studio_graphite: {
            body: '#3C4452', grip: '#22262E', metal: '#B8C4D0', barrel: '#2B313C',
            plinth: '#232832', shutter: '#E04646', glow: '#00E5FF'
        },
        polar_silver: {
            body: '#DCE4EC', grip: '#2D3440', metal: '#9AA8B8', barrel: '#353C47',
            plinth: '#28303B', shutter: '#2F6FD6', glow: '#00E5FF'
        },
        vintage_cream: {
            body: '#F0E5D3', grip: '#5A3A22', metal: '#D4A24C', barrel: '#2F2C2A',
            plinth: '#2B2420', shutter: '#C93B4B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_graphite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        hasPedestal,
        hasLensHood,
        plinthW: 0.76 * S,
        plinthH: 0.14 * S,
        plinthD: 0.54 * S,
        stemH: 0.16 * S,
        bodyW: 0.86 * S,
        bodyH: 0.56 * S,
        bodyD: 0.25 * S,
        camY: hasPedestal ? (0.14 + 0.14 + 0.28) * S : 0,
        prismW: 0.34 * S,
        prismH: 0.13 * S,
        prismD: 0.22 * S,
        lensZBase: 0.125 * S,
        lensDepth: lensDepth * S,
        rLensMount: 0.235 * S,
        rBarrel: 0.205 * S,
        rBarrelFront: 0.215 * S,
        rLensInner: 0.155 * S,
        rGlass: 0.165 * S,
        rDial: 0.068 * S,
        rOrbit: 0.305 * S,
        lcdW: 0.44 * S,
        lcdH: 0.30 * S
    });

    const matBody = makeMat('mat_cam_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
    });
    const matGrip = makeMat('mat_cam_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'leather'
    });
    const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBarrel = makeMat('mat_cam_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.62
    });
    const matPlinth = makeMat('mat_cam_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'rubber'
    });
    const matShutter = makeMat('mat_cam_shutter', 'cloth_accent', {
        color: pal.shutter, roughness: 0.32, metalness: 0.18, hdrClearcoat: 0.6
    });
    const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cam_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
        if (matByName.mat_cam_grip) matByName.mat_cam_grip.color.set(p.grip);
        if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
        if (matByName.mat_cam_barrel) matByName.mat_cam_barrel.color.set(p.barrel);
        if (matByName.mat_cam_plinth) matByName.mat_cam_plinth.color.set(p.plinth);
        if (matByName.mat_cam_shutter) matByName.mat_cam_shutter.color.set(p.shutter);
        if (matByName.mat_cam_glow) {
            matByName.mat_cam_glow.color.set(g);
            setDayEmissive(matByName.mat_cam_glow, g, 0.35);
            setNightEmissive(matByName.mat_cam_glow, g, 1.55);
        }
    });

    const latheSegs = lodSeg(28, 16);
    const camCenterY = L.camY;
    const bodyTopY = camCenterY + L.bodyH * 0.5;
    const bodyBotY = camCenterY - L.bodyH * 0.5;
    const bodyFrontZ = L.bodyD * 0.5;
    const bodyBackZ = -L.bodyD * 0.5;

    // 1. Optional Showcase Pedestal + Plaque Console
    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * L.plinthW * 0.39, 0.013 * S, sz * L.plinthD * 0.37);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.088 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_cam_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121720';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('OPTIC 50mm f/1.4', w * 0.5, h * 0.42, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('RAW  4K  60FPS', w * 0.5, h * 0.74, w - 56);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stem = makeMesh('showcase_stem', makeRoundedBox(0.14 * S, L.stemH + 0.04 * S, 0.14 * S, 0.025 * S, 2, 2.5), matMetal);
        stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
        const collarGeo = makeRoundedBox(0.22 * S, 0.032 * S, 0.22 * S, 0.012 * S, 2, 2.5);
        const stemCollarBot = makeMesh('showcase_stem_collar_bot', collarGeo, matBody);
        stemCollarBot.position.set(0, L.plinthH + 0.014 * S, 0);
        const stemCollarTop = makeMesh('showcase_stem_collar_top', collarGeo, matBody);
        stemCollarTop.position.set(0, bodyBotY - 0.006 * S, 0);
        animGroup.add(stem, stemCollarBot, stemCollarTop);
        collarGeo.dispose();

        addAutoCollider(plinth, { name: 'col_showcase_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    // 2. Camera Main Body & Ergonomic Leatherette Grip
    const bodyShell = markNamedPart(makeMesh(
        'camera_body_shell',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.082 * S, 3, 2.6),
        matBody
    ));
    bodyShell.position.set(0, camCenterY, 0);

    const gripBand = makeMesh(
        'camera_grip_band',
        makeRoundedBox(L.bodyW + 0.016 * S, L.bodyH * 0.56, L.bodyD + 0.014 * S, 0.068 * S, 3, 2.5),
        matGrip
    );
    gripBand.position.set(0, camCenterY - 0.025 * S, 0);

    const handgripBolster = makeMesh(
        'camera_handgrip_bolster',
        makeRoundedBox(0.17 * S, L.bodyH * 0.78, 0.12 * S, 0.048 * S, 3, 2.4),
        matGrip
    );
    handgripBolster.position.set(-L.bodyW * 0.37, camCenterY - 0.02 * S, bodyFrontZ + 0.024 * S);

    const topPlateTrim = makeMesh(
        'camera_top_plate',
        makeRoundedBox(L.bodyW * 0.92, 0.065 * S, L.bodyD * 0.92, 0.028 * S, 2, 2.6),
        matMetal
    );
    topPlateTrim.position.set(0, bodyTopY - 0.024 * S, 0);
    animGroup.add(bodyShell, gripBand, handgripBolster, topPlateTrim);

    // 3. Top Pentaprism, Hot-Shoe, Shutter Button & Mode Dials
    const pentaprism = markNamedPart(makeMesh(
        'camera_pentaprism',
        makeRoundedBox(L.prismW, L.prismH, L.prismD, 0.036 * S, 3, 2.5, 0.76),
        matBody
    ));
    pentaprism.position.set(0, bodyTopY + L.prismH * 0.38, 0.006 * S);

    const hotshoeBase = makeMesh('camera_hotshoe_base', makeRoundedBox(0.13 * S, 0.018 * S, 0.12 * S, 0.005 * S, 2, 2.4), matMetal);
    hotshoeBase.position.set(0, bodyTopY + L.prismH * 0.88, -0.005 * S);
    const railGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.11 * S, 0.004 * S, 2, 2.4);
    const hotshoeRailL = makeMesh('camera_hotshoe_rail_l', railGeo, matBarrel);
    hotshoeRailL.position.set(0.052 * S, bodyTopY + L.prismH * 0.95, -0.005 * S);
    const hotshoeRailR = makeMesh('camera_hotshoe_rail_r', railGeo, matBarrel);
    hotshoeRailR.position.set(-0.052 * S, bodyTopY + L.prismH * 0.95, -0.005 * S);
    railGeo.dispose();

    const shutterCollar = makeMesh(
        'camera_shutter_collar',
        makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.024 * S], [0.042 * S, 0.032 * S], [0, 0.032 * S]], lodSeg(18, 12)),
        matMetal
    );
    shutterCollar.position.set(-L.bodyW * 0.33, bodyTopY - 0.006 * S, 0.045 * S);

    const shutterBtn = markNamedPart(makeMesh(
        'camera_shutter_btn',
        makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.026 * S], [0.028 * S, 0.034 * S], [0, 0.034 * S]], lodSeg(18, 12)),
        matShutter
    ));
    shutterBtn.position.set(-L.bodyW * 0.33, bodyTopY + 0.018 * S, 0.045 * S);

    const modeDialPts = makeCogPoints(16, L.rDial, L.rDial * 0.88, 0.5);
    const modeDial = markNamedPart(makeMesh(
        'camera_mode_dial',
        bakeConvexEdgeHighlight(makeBeveledExtrude(modeDialPts, 0.046 * S, 0.006 * S, { axis: 'y', bevelSegments: 2 })),
        matBarrel
    ));
    modeDial.position.set(L.bodyW * 0.30, bodyTopY + 0.016 * S, -0.015 * S);

    const modeDialCap = makeMesh(
        'camera_mode_dial_cap',
        makeLatheProfile([[0, 0], [L.rDial * 0.72, 0], [L.rDial * 0.72, 0.012 * S], [0, 0.012 * S]], lodSeg(16, 10)),
        matMetal
    );
    modeDialCap.position.set(L.bodyW * 0.30, bodyTopY + 0.036 * S, -0.015 * S);

    const subDial = makeMesh(
        'camera_sub_dial',
        makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.030 * S], [0.036 * S, 0.036 * S], [0, 0.036 * S]], lodSeg(16, 10)),
        matMetal
    );
    subDial.position.set(-L.bodyW * 0.22, bodyTopY - 0.004 * S, -0.045 * S);

    animGroup.add(pentaprism, hotshoeBase, hotshoeRailL, hotshoeRailR, shutterCollar, shutterBtn, modeDial, modeDialCap, subDial);

    // 4. Front Flash, Recording Tally LED & Side Strap Lugs
    const flashBezel = makeMesh(
        'camera_flash_bezel',
        makeRecessedPanel(0.15 * S, 0.082 * S, 0.034 * S, 0.016 * S, 0.020 * S, 0.005 * S, { upAxis: '+z' }),
        matMetal
    );
    flashBezel.position.set(L.bodyW * 0.31, camCenterY + L.bodyH * 0.30, bodyFrontZ - 0.004 * S);

    const flashGlass = makeMesh(
        'camera_flash_glass',
        makeRoundedBox(0.112 * S, 0.046 * S, 0.014 * S, 0.005 * S, 2, 2.4),
        matGlow,
        false
    );
    flashGlass.position.set(L.bodyW * 0.31, camCenterY + L.bodyH * 0.30, bodyFrontZ + 0.003 * S);

    const recLed = makeMesh('camera_rec_led', new THREE.SphereGeometry(0.018 * S, 10, 8), matGlow, false);
    recLed.position.set(-L.bodyW * 0.24, camCenterY + L.bodyH * 0.31, bodyFrontZ + 0.005 * S);

    const lugGeo = makeRoundedBox(0.036 * S, 0.068 * S, 0.044 * S, 0.010 * S, 2, 2.4);
    const lugRingGeo = new THREE.TorusGeometry(0.030 * S, 0.007 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lug = makeMesh(`camera_strap_lug_${tag}`, lugGeo, matMetal);
        lug.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), camCenterY + 0.14 * S, 0);
        const lugRing = makeMesh(`camera_strap_ring_${tag}`, lugRingGeo, matMetal);
        lugRing.rotation.y = Math.PI * 0.5;
        lugRing.position.set(sx * (L.bodyW * 0.5 + 0.032 * S), camCenterY + 0.14 * S, 0);
        animGroup.add(lug, lugRing);
    }
    lugGeo.dispose();
    lugRingGeo.dispose();
    animGroup.add(flashBezel, flashGlass, recLed);

    // 5. Hero Multi-Element Optical Lens Assembly (+Z)
    const lensY = camCenterY - 0.015 * S;
    const mountFlange = markNamedPart(makeMesh(
        'lens_mount_flange',
        makeLatheProfile([
            [0, -0.015 * S],
            [L.rLensMount, -0.015 * S],
            [L.rLensMount, 0.022 * S],
            [L.rLensMount * 0.94, 0.036 * S],
            [0, 0.036 * S]
        ], latheSegs),
        matMetal
    ));
    mountFlange.rotation.x = Math.PI * 0.5;
    mountFlange.position.set(0, lensY, bodyFrontZ);

    const mountDot = makeMesh('lens_mount_dot', new THREE.SphereGeometry(0.012 * S, 8, 6), matShutter, false);
    mountDot.position.set(0, lensY + L.rLensMount * 0.88, bodyFrontZ + 0.034 * S);

    const barrelMain = markNamedPart(makeMesh(
        'lens_barrel_main',
        makeLatheProfile([
            [0, 0],
            [L.rBarrel * 0.98, 0],
            [L.rBarrel, 0.04 * S],
            [L.rBarrel, L.lensDepth * 0.58],
            [L.rBarrelFront, L.lensDepth * 0.66],
            [L.rBarrelFront, L.lensDepth * 0.94],
            [L.rLensInner + 0.018 * S, L.lensDepth],
            [0, L.lensDepth]
        ], latheSegs),
        matBarrel
    ));
    barrelMain.rotation.x = Math.PI * 0.5;
    barrelMain.position.set(0, lensY, bodyFrontZ + 0.022 * S);

    const focusRing = makeMesh(
        'lens_focus_ring',
        makeLatheProfile([
            [0, 0],
            [L.rBarrel + 0.012 * S, 0],
            [L.rBarrel + 0.015 * S, 0.012 * S],
            [L.rBarrel + 0.015 * S, L.lensDepth * 0.42],
            [L.rBarrel + 0.012 * S, L.lensDepth * 0.46],
            [0, L.lensDepth * 0.46]
        ], latheSegs),
        matPlinth
    );
    focusRing.rotation.x = Math.PI * 0.5;
    focusRing.position.set(0, lensY, bodyFrontZ + 0.045 * S);

    const accentRing = makeMesh(
        'lens_accent_ring',
        new THREE.TorusGeometry(L.rBarrelFront + 0.003 * S, 0.011 * S, 10, latheSegs),
        matGlow,
        false
    );
    accentRing.position.set(0, lensY, bodyFrontZ + 0.022 * S + L.lensDepth * 0.78);

    animGroup.add(mountFlange, mountDot, barrelMain, focusRing, accentRing);

    // 6. Articulated Optical Core (core_pivot) + Spec Decal + Convex Glass Dome
    const lensFrontZ = bodyFrontZ + 0.022 * S + L.lensDepth;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, lensY, lensFrontZ - 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreCirclePts = [];
    const circleSegs = 24;
    for (let i = 0; i < circleSegs; i++) {
        const a = (i / circleSegs) * Math.PI * 2;
        coreCirclePts.push([Math.cos(a) * L.rLensInner, Math.sin(a) * L.rLensInner]);
    }
    const opticalCore = makeMesh(
        'lens_optical_core',
        makeBeveledExtrude(coreCirclePts, 0.024 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }),
        matPlinth
    );
    opticalCore.position.set(0, 0, -0.006 * S);
    corePivot.add(opticalCore);

    const matLensDecal = makeCanvasDecal('mat_cam_lens_reticle', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.48;
        const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
        grad.addColorStop(0, '#070B14');
        grad.addColorStop(0.45, '#10223A');
        grad.addColorStop(0.78, '#1B3A5C');
        grad.addColorStop(1, '#0C1118');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.66, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = 'rgba(255,255,255,0.75)';
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rad * 0.36, cy + Math.sin(a) * rad * 0.36);
            ctx2d.lineTo(cx + Math.cos(a + 0.55) * rad * 0.64, cy + Math.sin(a + 0.55) * rad * 0.64);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = 'rgba(255,255,255,0.85)';
        ctx2d.beginPath();
        ctx2d.ellipse(cx - rad * 0.28, cy - rad * 0.28, rad * 0.16, rad * 0.09, -0.7, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx + rad * 0.24, cy + rad * 0.22, rad * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.12, metalness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('lens_spec_ring_decal', opticalCore, matLensDecal, [L.rLensInner * 1.76, L.rLensInner * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: corePivot
    });

    const apertureRing = makeMesh(
        'lens_aperture_ring',
        new THREE.TorusGeometry(L.rLensInner + 0.006 * S, 0.012 * S, 8, latheSegs),
        matMetal
    );
    apertureRing.position.set(0, 0, 0.014 * S);

    const glassDomeGeo = new THREE.SphereGeometry(L.rGlass, lodSeg(24, 16), lodSeg(12, 8), 0, Math.PI * 2, 0, Math.PI * 0.36);
    const frontGlass = markNamedPart(makeMesh('lens_front_glass', glassDomeGeo, matGlass, false));
    frontGlass.rotation.x = Math.PI * 0.5;
    frontGlass.position.set(0, 0, -L.rGlass * 0.72 + 0.014 * S);
    corePivot.add(apertureRing, frontGlass);

    // 7. Optional Petal Lens Hood + Floating Focus Orbit Ring (ring_1_pivot)
    if (L.hasLensHood) {
        const petalGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, 2.4);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5);
            const petal = makeMesh(`lens_hood_petal_${i}`, petalGeo, matBarrel);
            const rPetal = L.rBarrelFront - 0.008 * S;
            petal.position.set(Math.sin(ang) * rPetal, lensY + Math.cos(ang) * rPetal, lensFrontZ + 0.032 * S);
            petal.rotation.z = -ang;
            animGroup.add(petal);
        }
        petalGeo.dispose();

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, lensY, lensFrontZ - 0.04 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const orbitRing = makeMesh(
            'lens_orbit_ring',
            new THREE.TorusGeometry(L.rOrbit, 0.011 * S, 8, lodSeg(32, 18)),
            matMetal,
            false
        );
        ringPivot.add(orbitRing);

        const tickGeo = makeRoundedBox(0.016 * S, 0.056 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const tick = makeMesh(`lens_orbit_tick_${i}`, tickGeo, matGlow, false);
            tick.position.set(Math.cos(a) * L.rOrbit, Math.sin(a) * L.rOrbit, 0);
            tick.rotation.z = a + Math.PI * 0.5;
            ringPivot.add(tick);
        }
        tickGeo.dispose();
    }

    // 8. Back 3/4 Polish: Recessed Live-View LCD, Viewfinder Eyecup & Rear Controls (-Z)
    const rearLcdBay = markNamedPart(makeMesh(
        'camera_rear_lcd_bay',
        makeRecessedPanel(L.lcdW + 0.06 * S, L.lcdH + 0.05 * S, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }),
        matBarrel
    ));
    rearLcdBay.position.set(0.08 * S, camCenterY - 0.02 * S, bodyBackZ + 0.006 * S);

    const rearLcdPlate = makeMesh(
        'camera_rear_lcd_plate',
        makeRoundedBox(L.lcdW, L.lcdH, 0.016 * S, 0.004 * S, 2, 2.5),
        matPlinth
    );
    rearLcdPlate.position.set(0.08 * S, camCenterY - 0.02 * S, bodyBackZ - 0.005 * S);
    animGroup.add(rearLcdBay, rearLcdPlate);

    const matLcdDecal = makeCanvasDecal('mat_cam_rear_lcd', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.moveTo(w / 3, 24);
        ctx2d.lineTo(w / 3, h - 24);
        ctx2d.moveTo((w * 2) / 3, 24);
        ctx2d.lineTo((w * 2) / 3, h - 24);
        ctx2d.moveTo(24, h / 3);
        ctx2d.lineTo(w - 24, h / 3);
        ctx2d.moveTo(24, (h * 2) / 3);
        ctx2d.lineTo(w - 24, (h * 2) / 3);
        ctx2d.stroke();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.38, h * 0.35, w * 0.24, h * 0.30);

        ctx2d.fillStyle = '#E04646';
        ctx2d.beginPath();
        ctx2d.arc(48, 42, 12, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('ISO 400  1/250  F1.4', 32, h - 28, w - 64);
    }, {
        width: 512, height: 352, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('camera_rear_lcd_screen', rearLcdPlate, matLcdDecal, [L.lcdW * 0.90, L.lcdH * 0.88], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearEyecup = makeMesh(
        'camera_rear_eyecup',
        makeRecessedPanel(0.15 * S, 0.095 * S, 0.044 * S, 0.022 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' }),
        matPlinth
    );
    rearEyecup.position.set(0, bodyTopY + L.prismH * 0.34, -L.prismD * 0.5 - 0.008 * S);

    const rearDpad = makeMesh(
        'camera_rear_dpad',
        makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.018 * S], [0.052 * S, 0.024 * S], [0, 0.024 * S]], lodSeg(16, 10)),
        matMetal
    );
    rearDpad.rotation.x = -Math.PI * 0.5;
    rearDpad.position.set(-L.bodyW * 0.33, camCenterY - 0.06 * S, bodyBackZ);

    const rearBtnGeo = new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.022 * S, 10);
    const rearBtn1 = makeMesh('camera_rear_btn_1', rearBtnGeo, matBarrel);
    rearBtn1.rotation.x = -Math.PI * 0.5;
    rearBtn1.position.set(-L.bodyW * 0.35, camCenterY + 0.11 * S, bodyBackZ - 0.004 * S);
    const rearBtn2 = makeMesh('camera_rear_btn_2', rearBtnGeo, matMetal);
    rearBtn2.rotation.x = -Math.PI * 0.5;
    rearBtn2.position.set(-L.bodyW * 0.27, camCenterY + 0.11 * S, bodyBackZ - 0.004 * S);
    rearBtnGeo.dispose();

    animGroup.add(rearEyecup, rearDpad, rearBtn1, rearBtn2);

    // 9. Standard Sockets & Colliders
    addSocket('label_anchor', animGroup, [0, bodyTopY + L.prismH + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([bodyShell, barrelMain], { name: 'col_camera_body', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: L.hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: L.hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}