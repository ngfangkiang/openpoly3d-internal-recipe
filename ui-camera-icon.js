// Asset: ui_camera_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Vinyl-Chibi SaaS 3D Camera Icon

export const meta = {
    id: 'ui_camera_icon',
    name: '3D Camera UI Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'camera', 'photography', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'retro_silver', 'coral_pop'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lensDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.36, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasFlashUnit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'SaaS Cobalt Hero',
            values: { colorway: 'saas_cobalt', accentColor: '', lensDepth: 0.24, hasPedestal: true, hasFlashUnit: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Coral Pancake',
            values: { colorway: 'coral_pop', accentColor: '', lensDepth: 0.16, hasPedestal: false, hasFlashUnit: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Retro Telephoto Showcase',
            values: { colorway: 'retro_silver', accentColor: '', lensDepth: 0.36, hasPedestal: true, hasFlashUnit: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Studio Tally',
            values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', lensDepth: 0.28, hasPedestal: true, hasFlashUnit: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Rangefinder Stand',
            values: { colorway: 'retro_silver', accentColor: '#FF9E2C', lensDepth: 0.20, hasPedestal: true, hasFlashUnit: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ui_video_clapper_icon', 'ui_microphone_icon', 'ui_gallery_frame_icon', 'ui_cloud_upload_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'retro_silver', 'coral_pop'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lensDepth = clamp(options.lensDepth, 0.16, 0.36, 0.24);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasFlashUnit = options.hasFlashUnit !== undefined ? Boolean(options.hasFlashUnit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, lensDepth, hasPedestal, hasFlashUnit, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { body: '#DCE6F2', grip: '#252B36', metal: '#2F6FD6', accent: '#FF5A5F', glow: '#00E5FF' },
        retro_silver: { body: '#E6E9EE', grip: '#2B2724', metal: '#B8C4D0', accent: '#D4A24C', glow: '#FF9E2C' },
        coral_pop: { body: '#FFF4EE', grip: '#2D3040', metal: '#E85D75', accent: '#FFB443', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthHVal = 0.14 * S;
    const stemHVal = 0.18 * S;
    const bodyHVal = 0.56 * S;
    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: plinthHVal,
        plinthD: 0.54 * S,
        stemH: stemHVal,
        bodyW: 0.84 * S,
        bodyH: bodyHVal,
        bodyD: 0.28 * S,
        lensD: lensDepth * S,
        lensX: 0.045 * S,
        lensY: -0.015 * S,
        rLensOuter: 0.205 * S,
        rLensMid: 0.182 * S,
        rLensGlass: 0.144 * S,
        rShutter: 0.044 * S,
        rDial: 0.064 * S,
        rDpad: 0.072 * S,
        camCenterY: hasPedestal ? (plinthHVal + stemHVal + bodyHVal * 0.5 - 0.015 * S) : 0
    });

    const matBody = makeMat('mat_cam_body', 'primary_surface', {
        color: pal.body, roughness: 0.32, metalness: 0.10, hdrClearcoat: 0.58
    });
    const matGrip = makeMat('mat_cam_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matAccent = makeMat('mat_cam_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.42, metalness: 0.12
    });
    const matBaffle = makeMat('mat_cam_baffle', 'stone_mineral', {
        color: '#171A21', roughness: 0.90, metalness: 0.04
    });
    const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
        color: '#9EE2FF', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cam_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
        if (matByName.mat_cam_grip) matByName.mat_cam_grip.color.set(p.grip);
        if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
        if (matByName.mat_cam_accent) matByName.mat_cam_accent.color.set(p.accent);
        if (matByName.mat_cam_glow) {
            matByName.mat_cam_glow.color.set(g);
            setDayEmissive(matByName.mat_cam_glow, g, 0.35);
            setNightEmissive(matByName.mat_cam_glow, g, 1.55);
        }
    });

    // 1. Optional Showcase Pedestal & Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matGrip));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * L.plinthW * 0.40, 0.013 * S, sz * L.plinthD * 0.36);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.34 * S, 0.088 * S, 0.040 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_cam_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10151F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CAM-3D PRO', 36, h * 0.42, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('35MM  f/1.8  OPTICAL', 36, h * 0.74, w - 72);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stem = makeMesh('showcase_stem', makeRoundedBox(0.14 * S, L.stemH, 0.14 * S, 0.024 * S, 2, 2.5), matMetal);
        stem.position.set(0, L.plinthH + L.stemH * 0.5 - 0.010 * S, 0);
        const collarGeo = makeRoundedBox(0.22 * S, 0.032 * S, 0.22 * S, 0.012 * S, 2, roleProfile.smoothness);
        const collarBot = makeMesh('showcase_stem_collar_bot', collarGeo, matBody);
        collarBot.position.set(0, L.plinthH + 0.012 * S, 0);
        const collarTop = makeMesh('showcase_stem_collar_top', collarGeo, matBody);
        collarTop.position.set(0, L.plinthH + L.stemH - 0.020 * S, 0);
        animGroup.add(stem, collarBot, collarTop);
        collarGeo.dispose();
    }

    // 2. Primary Camera Body Assembly
    const cameraHost = makeGroup('camera_body_host');
    cameraHost.position.set(0, L.camCenterY, 0);
    animGroup.add(cameraHost);

    const bodyMain = markNamedPart(makeMesh('camera_body_main', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.072 * S, 3, 2.6), matBody));
    const gripBand = markNamedPart(makeMesh('camera_grip_band', makeRoundedBox(L.bodyW + 0.016 * S, L.bodyH * 0.54, L.bodyD + 0.016 * S, 0.048 * S, 3, 2.5), matGrip));
    gripBand.position.set(0, -0.025 * S, 0);
    const handGrip = markNamedPart(makeMesh('camera_hand_grip', makeRoundedBox(0.185 * S, L.bodyH * 0.76, 0.095 * S, 0.038 * S, 3, 2.5), matGrip));
    handGrip.position.set(-L.bodyW * 0.365, -0.025 * S, L.bodyD * 0.5 + 0.010 * S);
    const gripStripe = makeMesh('camera_grip_stripe', makeRoundedBox(0.024 * S, L.bodyH * 0.46, 0.028 * S, 0.008 * S, 2, 2.4), matAccent);
    gripStripe.position.set(-L.bodyW * 0.29, -0.025 * S, L.bodyD * 0.5 + 0.042 * S);

    const topDeck = markNamedPart(makeMesh('camera_top_deck', makeRoundedBox(L.bodyW * 0.92, 0.068 * S, L.bodyD * 0.90, 0.024 * S, 3, 2.6), matMetal));
    topDeck.position.set(0, L.bodyH * 0.5 + 0.014 * S, 0);
    cameraHost.add(bodyMain, gripBand, handGrip, gripStripe, topDeck);

    // 3. Pentaprism Viewfinder Hump & Eyecup
    const prismPts = [
        [-0.175 * S, 0],
        [0.175 * S, 0],
        [0.115 * S, 0.135 * S],
        [-0.115 * S, 0.135 * S]
    ];
    const prismHump = markNamedPart(makeMesh('camera_prism_hump', makeBeveledExtrude(prismPts, L.bodyD * 0.76, 0.018 * S, {
        axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 3
    }), matBody));
    prismHump.position.set(L.lensX, L.bodyH * 0.5 + 0.030 * S, 0);
    cameraHost.add(prismHump);

    const vfBezel = makeMesh('camera_vf_bezel', makeRecessedPanel(0.125 * S, 0.072 * S, 0.036 * S, 0.018 * S, 0.022 * S, 0.006 * S), matGrip);
    vfBezel.position.set(L.lensX, L.bodyH * 0.5 + 0.095 * S, L.bodyD * 0.38 + 0.006 * S);
    const vfGlass = makeMesh('camera_vf_glass', makeRoundedBox(0.088 * S, 0.038 * S, 0.014 * S, 0.005 * S, 2, 2.4), matGlass, false);
    vfGlass.position.set(L.lensX, L.bodyH * 0.5 + 0.095 * S, L.bodyD * 0.38 + 0.018 * S);
    const eyecupRear = makeMesh('camera_eyecup_rear', makeRecessedPanel(0.145 * S, 0.085 * S, 0.044 * S, 0.022 * S, 0.026 * S, 0.008 * S), matGrip);
    eyecupRear.rotation.y = Math.PI;
    eyecupRear.position.set(L.lensX, L.bodyH * 0.5 + 0.092 * S, -L.bodyD * 0.38 - 0.014 * S);
    cameraHost.add(vfBezel, vfGlass, eyecupRear);

    // 4. Top Deck Dials, Shutter Release & Side Strap Lugs
    const shutterCollarGeo = makeLatheProfile([
        [0, 0], [L.rShutter * 1.25, 0], [L.rShutter * 1.18, 0.028 * S], [0, 0.028 * S]
    ], 18);
    const shutterCollar = makeMesh('camera_shutter_collar', shutterCollarGeo, matBody);
    shutterCollar.position.set(-L.bodyW * 0.33, L.bodyH * 0.5 + 0.036 * S, 0.035 * S);

    const shutterBtnGeo = makeLatheProfile([
        [0, 0], [L.rShutter * 0.92, 0], [L.rShutter * 0.88, 0.038 * S], [L.rShutter * 0.65, 0.046 * S], [0, 0.048 * S]
    ], 18);
    const shutterBtn = markNamedPart(makeMesh('camera_shutter_btn', shutterBtnGeo, matAccent));
    shutterBtn.position.set(-L.bodyW * 0.33, L.bodyH * 0.5 + 0.056 * S, 0.035 * S);

    const modeDialGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial * 1.03, 0.020 * S], [L.rDial * 0.98, 0.052 * S], [L.rDial * 0.90, 0.058 * S], [0, 0.058 * S]
    ], 22);
    const modeDial = markNamedPart(makeMesh('camera_mode_dial', modeDialGeo, matGrip));
    modeDial.position.set(L.bodyW * 0.34, L.bodyH * 0.5 + 0.036 * S, -0.010 * S);
    cameraHost.add(shutterCollar, shutterBtn, modeDial);

    const matDialDecal = makeCanvasDecal('mat_cam_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1A1E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE6F2';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        const labels = ['M', 'A', 'S', 'P', 'C1', 'C2'];
        for (let i = 0; i < labels.length; i++) {
            const ang = (i / labels.length) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.fillText(labels[i], cx + Math.cos(ang) * w * 0.28, cy + Math.sin(ang) * h * 0.28, 56);
        }
        ctx2d.fillStyle = pal.accent;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { size: 256, clipCircle: true });
    mountSurfaceDecal('camera_mode_dial_decal', modeDial, matDialDecal, [L.rDial * 1.62, L.rDial * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: cameraHost
    });

    const isoDialGeo = makeLatheProfile([
        [0, 0], [L.rDial * 0.68, 0], [L.rDial * 0.65, 0.044 * S], [0, 0.046 * S]
    ], 18);
    const isoDial = makeMesh('camera_iso_dial', isoDialGeo, matMetal);
    isoDial.position.set(-L.bodyW * 0.19, L.bodyH * 0.5 + 0.036 * S, -0.025 * S);
    cameraHost.add(isoDial);

    const lugGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.056 * S, 0.012 * S, 2, 2.4);
    const strapRingGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lug = makeMesh(`camera_strap_lug_${tag}`, lugGeo, matMetal);
        lug.position.set(sx * (L.bodyW * 0.5 + 0.010 * S), L.bodyH * 0.26, 0);
        const sRing = makeMesh(`camera_strap_ring_${tag}`, strapRingGeo, matMetal);
        sRing.rotation.y = Math.PI * 0.5;
        sRing.position.set(sx * (L.bodyW * 0.5 + 0.036 * S), L.bodyH * 0.24, 0);
        cameraHost.add(lug, sRing);
    }
    lugGeo.dispose();
    strapRingGeo.dispose();

    // 5. Hero Multi-Tiered Optical Lens & Glowing Core Pivot
    const lensBaseZ = L.bodyD * 0.5 - 0.018 * S;
    const lensFrontZ = lensBaseZ + L.lensD;

    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rLensOuter * 1.12, 0], [L.rLensOuter * 1.08, 0.036 * S], [0, 0.036 * S]
    ], 28);
    const lensFlange = makeMesh('camera_lens_flange', flangeGeo, matMetal);
    lensFlange.rotation.x = Math.PI * 0.5;
    lensFlange.position.set(L.lensX, L.lensY, lensBaseZ);

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rLensOuter, 0],
        [L.rLensOuter, L.lensD * 0.34],
        [L.rLensMid, L.lensD * 0.42],
        [L.rLensMid, L.lensD * 0.90],
        [L.rLensMid * 0.94, L.lensD],
        [0, L.lensD]
    ], 32);
    const lensBarrel = markNamedPart(makeMesh('camera_lens_barrel', barrelGeo, matGrip));
    lensBarrel.rotation.x = Math.PI * 0.5;
    lensBarrel.position.set(L.lensX, L.lensY, lensBaseZ);

    const focusRingGeo = makeLatheProfile([
        [0, 0], [L.rLensMid * 1.055, 0], [L.rLensMid * 1.055, L.lensD * 0.32], [0, L.lensD * 0.32]
    ], 28);
    const focusRing = makeMesh('camera_focus_ring', focusRingGeo, matGrip);
    focusRing.rotation.x = Math.PI * 0.5;
    focusRing.position.set(L.lensX, L.lensY, lensBaseZ + L.lensD * 0.48);

    const apertureRingGeo = new THREE.TorusGeometry(L.rLensMid * 0.99, 0.013 * S, 10, 30);
    const apertureRing = makeMesh('camera_aperture_ring', apertureRingGeo, matAccent);
    apertureRing.position.set(L.lensX, L.lensY, lensFrontZ - 0.022 * S);

    const baffleGeo = makeLatheProfile([
        [0, 0], [L.rLensGlass * 1.04, 0], [L.rLensGlass * 0.84, 0.042 * S], [0, 0.042 * S]
    ], 24);
    const lensBaffle = makeMesh('camera_lens_baffle', baffleGeo, matBaffle);
    lensBaffle.rotation.x = Math.PI * 0.5;
    lensBaffle.position.set(L.lensX, L.lensY, lensFrontZ - 0.036 * S);

    const glassDomeGeo = makeLatheProfile([
        [0, 0],
        [L.rLensGlass, 0],
        [L.rLensGlass * 0.88, 0.018 * S],
        [L.rLensGlass * 0.56, 0.034 * S],
        [L.rLensGlass * 0.24, 0.042 * S],
        [0, 0.044 * S]
    ], 28);
    const lensGlass = markNamedPart(makeMesh('camera_lens_glass', glassDomeGeo, matGlass, false));
    lensGlass.rotation.x = Math.PI * 0.5;
    lensGlass.position.set(L.lensX, L.lensY, lensFrontZ - 0.008 * S);

    cameraHost.add(lensFlange, lensBarrel, focusRing, apertureRing, lensBaffle, lensGlass);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.lensX, L.camCenterY + L.lensY, lensFrontZ + 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const irisRing = makeMesh('camera_lens_iris_core', new THREE.TorusGeometry(L.rLensGlass * 0.54, 0.012 * S, 8, 22), matGlow, false);
    const sensorCrystal = makeMesh('camera_sensor_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))), matGlow, false);
    sensorCrystal.scale.set(1, 1, 0.45);
    corePivot.add(irisRing, sensorCrystal);

    // 6. Front Tally LED & Accent Details
    const recBezel = makeMesh('camera_rec_bezel', makeRoundedBox(0.056 * S, 0.056 * S, 0.026 * S, 0.012 * S, 2, 2.4), matMetal);
    recBezel.position.set(L.bodyW * 0.34, L.bodyH * 0.30, L.bodyD * 0.5 + 0.004 * S);
    const recLed = makeMesh('camera_rec_led', new THREE.SphereGeometry(0.018 * S, 10, 8), matGlow, false);
    recLed.position.set(L.bodyW * 0.34, L.bodyH * 0.30, L.bodyD * 0.5 + 0.016 * S);
    cameraHost.add(recBezel, recLed);

    // 7. Rear LCD Display, Live-View HUD Decal & Tactile Rear Controls (Back 3/4 Polish)
    const rearLcdFrame = markNamedPart(makeMesh('camera_rear_lcd_frame', makeRoundedBox(0.45 * S, 0.33 * S, 0.036 * S, 0.018 * S, 2, 2.5), matGrip));
    rearLcdFrame.position.set(0.075 * S, -0.025 * S, -L.bodyD * 0.5 - 0.008 * S);
    cameraHost.add(rearLcdFrame);

    const matRearLcd = makeCanvasDecal('mat_cam_rear_lcd_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx2d.lineWidth = 3;
        for (let i = 1; i <= 2; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo((w * i) / 3, 24);
            ctx2d.lineTo((w * i) / 3, h - 24);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(24, (h * i) / 3);
            ctx2d.lineTo(w - 24, (h * i) / 3);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        const bx = w * 0.36, by = h * 0.34, bw = w * 0.28, bh = h * 0.32;
        ctx2d.strokeRect(bx, by, bw, bh);
        ctx2d.fillStyle = '#FF3B6B';
        ctx2d.beginPath();
        ctx2d.arc(44, 42, 12, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('REC 4K 60', 68, 42, 220);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillText('ISO 400  1/250  f/1.8', 32, h - 38, w - 64);
    }, {
        width: 512, height: 360, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('camera_rear_lcd_screen', rearLcdFrame, matRearLcd, [0.40 * S, 0.28 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: cameraHost
    });

    const dpadGeo = makeLatheProfile([
        [0, 0], [L.rDpad, 0], [L.rDpad * 0.94, 0.022 * S], [0, 0.024 * S]
    ], 18);
    const rearDpad = makeMesh('camera_rear_dpad', dpadGeo, matMetal);
    rearDpad.rotation.x = -Math.PI * 0.5;
    rearDpad.position.set(-L.bodyW * 0.32, -0.055 * S, -L.bodyD * 0.5 - 0.004 * S);

    const rearBtnGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const rearBtnTop = makeMesh('camera_rear_btn_top', rearBtnGeo, matAccent);
    rearBtnTop.position.set(-L.bodyW * 0.32, 0.105 * S, -L.bodyD * 0.5 - 0.010 * S);
    const rearBtnBot = makeMesh('camera_rear_btn_bot', rearBtnGeo, matMetal);
    rearBtnBot.position.set(-L.bodyW * 0.32, -0.175 * S, -L.bodyD * 0.5 - 0.010 * S);
    cameraHost.add(rearDpad, rearBtnTop, rearBtnBot);
    rearBtnGeo.dispose();

    // 8. Optional Pop-Up Flash Unit & Orbiting Focus Ring
    if (hasFlashUnit) {
        const hotshoe = makeMesh('camera_hotshoe_rail', makeRoundedBox(0.14 * S, 0.026 * S, 0.13 * S, 0.006 * S, 2, 2.4), matMetal);
        hotshoe.position.set(L.lensX, L.bodyH * 0.5 + 0.162 * S, 0);
        const flashHousing = markNamedPart(makeMesh('camera_flash_housing', makeRoundedBox(0.24 * S, 0.135 * S, 0.17 * S, 0.028 * S, 3, 2.6), matBody));
        flashHousing.position.set(L.lensX, L.bodyH * 0.5 + 0.235 * S, 0.012 * S);
        const flashReflector = makeMesh('camera_flash_reflector', makeRecessedPanel(0.185 * S, 0.082 * S, 0.036 * S, 0.016 * S, 0.022 * S, 0.006 * S), matMetal);
        flashReflector.position.set(L.lensX, L.bodyH * 0.5 + 0.235 * S, 0.095 * S);
        const flashTube = makeMesh('camera_flash_tube', makeRoundedBox(0.135 * S, 0.028 * S, 0.018 * S, 0.008 * S, 2, 2.4), matGlow, false);
        flashTube.position.set(L.lensX, L.bodyH * 0.5 + 0.235 * S, 0.104 * S);
        const flashGlass = makeMesh('camera_flash_glass', makeRoundedBox(0.155 * S, 0.052 * S, 0.014 * S, 0.006 * S, 2, 2.4), matGlass, false);
        flashGlass.position.set(L.lensX, L.bodyH * 0.5 + 0.235 * S, 0.114 * S);
        cameraHost.add(hotshoe, flashHousing, flashReflector, flashTube, flashGlass);

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.camCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        }));
        const orbitRing = makeMesh('camera_orbit_ring', new THREE.TorusGeometry(0.58 * S, 0.018 * S, 8, 32), matMetal);
        orbitRing.rotation.set(0.42, 0, -0.22);
        const pipGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
        const pipL = makeMesh('camera_orbit_pip_l', pipGeo, matGlow, false);
        pipL.position.set(0.56 * S, 0.12 * S, 0.08 * S);
        const pipR = makeMesh('camera_orbit_pip_r', pipGeo, matAccent);
        pipR.position.set(-0.56 * S, -0.12 * S, -0.08 * S);
        ringPivot.add(orbitRing, pipL, pipR);
        pipGeo.dispose();
    }

    const labelY = L.camCenterY + L.bodyH * 0.5 + (hasFlashUnit ? 0.42 * S : 0.26 * S);
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_camera_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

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