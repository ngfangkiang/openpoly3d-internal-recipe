// Asset: vr_headset | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Spatial VR Headset commercial showcase with curved optical shield, pancake lenses, and dual strap configs.
// Includes optional display pedestal with telemetry plaque, articulated fit dial, and holographic calibration reticle.

export const meta = {
    id: 'vr_headset',
    name: 'Spatial VR Headset Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'wearable_tech'],
    sceneTags: ['vr', 'headset', 'spatial', 'ecommerce', 'product', 'tech', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_ceramic', options: ['lunar_ceramic', 'obsidian_pro', 'cobalt_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        visorDepth: { type: 'number', group: 'proportion', default: 0.36, min: 0.30, max: 0.44, step: 0.02 },
        strapStyle: { type: 'select', group: 'structure', default: 'halo_pro', options: ['halo_pro', 'elite_split'] },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Lunar Halo Pro',
            values: { colorway: 'lunar_ceramic', accentColor: '', visorDepth: 0.36, strapStyle: 'halo_pro', hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Desk Unit',
            values: { colorway: 'lunar_ceramic', accentColor: '', visorDepth: 0.30, strapStyle: 'elite_split', hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Obsidian Flagship',
            values: { colorway: 'obsidian_pro', accentColor: '#FF9E2C', visorDepth: 0.44, strapStyle: 'halo_pro', hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Mode',
            values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', visorDepth: 0.38, strapStyle: 'halo_pro', hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cobalt Elite Split',
            values: { colorway: 'cobalt_studio', accentColor: '#00E5FF', visorDepth: 0.34, strapStyle: 'elite_split', hasPedestal: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['wireless_studio_headphones', 'haptic_vr_controllers', 'smart_charging_dock', 'spatial_wearable_glasses'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_ceramic', 'obsidian_pro', 'cobalt_studio'], 'lunar_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const visorDepth = clamp(options.visorDepth, 0.30, 0.44, 0.36);
    const strapStyle = pick(options.strapStyle, ['halo_pro', 'elite_split'], 'halo_pro');
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, visorDepth, strapStyle, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        lunar_ceramic: {
            shell: '#E8EDF2',
            metal: '#B8C4D0',
            gasket: '#3C434E',
            dark: '#252B34',
            plinth: '#2A303A',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        obsidian_pro: {
            shell: '#2E343E',
            metal: '#7D8794',
            gasket: '#22262E',
            dark: '#181C22',
            plinth: '#1E232B',
            glass: '#6495B8',
            glow: '#FF9E2C'
        },
        cobalt_studio: {
            shell: '#2F6FD6',
            metal: '#C8D3DE',
            gasket: '#2D3542',
            dark: '#1F2633',
            plinth: '#232A36',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.84 * S,
        plinthH: 0.13 * S,
        plinthD: 0.74 * S,
        riserH: 0.30 * S,
        visorW: 0.74 * S,
        visorH: 0.34 * S,
        visorD: visorDepth * S,
        visorZ: 0.24 * S,
        armHalfX: 0.395 * S,
        armLen: 0.56 * S,
        strapRearZ: -0.44 * S,
        headsetY: hasPedestal ? 0.62 * S : 0.22 * S,
        rCam: 0.032 * S,
        rLens: 0.088 * S,
        rDial: 0.056 * S,
        rPod: 0.082 * S
    });

    const matShell = makeMat('mat_vr_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.28,
        metalness: 0.14,
        hdrClearcoat: 0.62,
        hdrClearcoatRoughness: 0.14
    });
    const matMetal = makeMat('mat_vr_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matGasket = makeMat('mat_vr_gasket', 'cloth_accent', {
        color: pal.gasket,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matDark = makeMat('mat_vr_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.62,
        metalness: 0.06,
        microKind: 'panel_lines'
    });
    const matPlinth = makeMat('mat_vr_plinth', 'secondary_trim', {
        color: pal.plinth,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_vr_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.08,
        metalness: 0.18,
        transparent: true,
        opacity: 0.38,
        depthWrite: false,
        side: THREE.FrontSide,
        hdrClearcoat: 1.0,
        hdrClearcoatRoughness: 0.06
    });
    const matOptic = makeMat('mat_vr_optic', 'glass_clear', {
        color: '#182436',
        roughness: 0.08,
        metalness: 0.38,
        hdrClearcoat: 0.95
    });
    const matGlow = makeMat('mat_vr_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vr_shell) matByName.mat_vr_shell.color.set(p.shell);
        if (matByName.mat_vr_metal) matByName.mat_vr_metal.color.set(p.metal);
        if (matByName.mat_vr_gasket) matByName.mat_vr_gasket.color.set(p.gasket);
        if (matByName.mat_vr_dark) matByName.mat_vr_dark.color.set(p.dark);
        if (matByName.mat_vr_plinth) matByName.mat_vr_plinth.color.set(p.plinth);
        if (matByName.mat_vr_glass) matByName.mat_vr_glass.color.set(p.glass);
        if (matByName.mat_vr_glow) {
            matByName.mat_vr_glow.color.set(g);
            setDayEmissive(matByName.mat_vr_glow, g, 0.35);
            setNightEmissive(matByName.mat_vr_glow, g, 1.50);
        }
    });

    // ---- 1. Optional Display Pedestal & Telemetry Plaque ----
    let plinthGroup = null;
    if (hasPedestal) {
        plinthGroup = makeGroup('vr_pedestal_group');
        animGroup.add(plinthGroup);

        const plinth = markNamedPart(makeMesh(
            'vr_display_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, -0.04 * S);
        plinthGroup.add(plinth);

        const plinthTrim = makeMesh(
            'vr_plinth_trim_ring',
            makeRoundedBox(L.plinthW * 0.94, 0.022 * S, L.plinthD * 0.94, 0.028 * S, 2, 2.6),
            matMetal
        );
        plinthTrim.position.set(0, L.plinthH + 0.018 * S, -0.04 * S);
        plinthGroup.add(plinthTrim);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`vr_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.38), 0.013 * S, -0.04 * S + sz * (L.plinthD * 0.36));
                plinthGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'vr_spec_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, -0.004 * S, 0], plinthGroup);

        const matPlaque = makeCanvasDecal('mat_vr_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F141D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 38px sans-serif';
            ctx2d.fillText('SPATIAL PRO XR-1', 30, 68, w - 60);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 24px monospace';
            ctx2d.fillText('4K MICRO-OLED  |  120HZ  |  6DOF', 30, 118, w - 60);
        }, {
            width: 512,
            height: 160,
            transparent: false,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.25,
            nightUseAccent: true
        });
        mountSurfaceDecal('vr_spec_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: plinthGroup
        });

        const riserBaseY = L.plinthH + 0.016 * S;
        const cradleY = L.headsetY - L.visorH * 0.5 - 0.020 * S;
        const riserStem = markNamedPart(makeMesh(
            'vr_stand_riser',
            makeTaperedTube(
                [[0, riserBaseY, -0.06 * S], [0, riserBaseY + L.riserH * 0.48, -0.02 * S], [0, cradleY + 0.025 * S, 0.08 * S]],
                [0.058 * S, 0.044 * S, 0.038 * S],
                12,
                10,
                { profile: 'rect', aspect: 0.68, widthHint: [1, 0, 0] }
            ),
            matMetal
        ));
        plinthGroup.add(riserStem);

        const stemCollar = makeMesh(
            'vr_stand_collar',
            makeRoundedBox(0.20 * S, 0.032 * S, 0.18 * S, 0.014 * S, 2, 2.5),
            matDark
        );
        stemCollar.position.set(0, riserBaseY + 0.012 * S, -0.06 * S);
        plinthGroup.add(stemCollar);

        const cradlePad = markNamedPart(makeMesh(
            'vr_stand_cradle_pad',
            makeRoundedBox(0.32 * S, 0.046 * S, 0.22 * S, 0.018 * S, 2, 2.5),
            matGasket
        ));
        cradlePad.position.set(0, cradleY + 0.020 * S, 0.16 * S);
        plinthGroup.add(cradlePad);

        const rearPropStrut = makeStrutBetween(
            'vr_stand_rear_support',
            [0, riserBaseY + 0.04 * S, -0.08 * S],
            [0, L.headsetY - 0.03 * S, L.strapRearZ + 0.02 * S],
            [0.022 * S, 0.018 * S],
            matMetal,
            { embedA: 0.016 * S, embedB: 0.018 * S, radialSeg: 8, parent: plinthGroup }
        );
        plinthGroup.add(rearPropStrut);
    }

    // ---- 2. Main VR Headset Assembly ----
    const headsetGroup = makeGroup('vr_headset_body');
    headsetGroup.position.set(0, L.headsetY, 0);
    animGroup.add(headsetGroup);

    // Primary G2 Visor Unibody Shell
    const visorChassis = markNamedPart(makeMesh(
        'vr_visor_chassis',
        makeRoundedBox(L.visorW, L.visorH, L.visorD, 0.092 * S, 3, 2.6),
        matShell
    ));
    visorChassis.position.set(0, 0, L.visorZ);
    headsetGroup.add(visorChassis);

    // Recessed Dark Sensor Bay behind Front Optical Glass
    const sensorBay = markNamedPart(makeMesh(
        'vr_front_sensor_bay',
        makeRecessedPanel(L.visorW * 0.84, L.visorH * 0.78, 0.056 * S, 0.028 * S, 0.034 * S, 0.008 * S),
        matDark
    ));
    sensorBay.position.set(0, 0, L.visorZ + L.visorD * 0.5 - 0.024 * S);
    headsetGroup.add(sensorBay);

    // Subtle Front Telemetry / EyeSight Decal inside Sensor Bay
    const matVisorHud = makeCanvasDecal('mat_vr_visor_hud', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.30, h * 0.50, 44, 0, Math.PI * 2);
        ctx2d.arc(w * 0.70, h * 0.50, 44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.42, h * 0.48, w * 0.16, 6);
        ctx2d.fillStyle = '#E8F4FF';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('OPTIC SYNC', w * 0.39, h * 0.78, w * 0.24);
    }, {
        width: 512,
        height: 256,
        transparent: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('vr_visor_hud_decal', sensorBay, matVisorHud, [L.visorW * 0.66, L.visorH * 0.52], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        parent: headsetGroup
    });

    // Curved Laminated Optical Front Glass Shield
    const frontGlass = markNamedPart(makeMesh(
        'vr_front_glass_shield',
        makeRoundedBox(L.visorW * 0.92, L.visorH * 0.86, 0.068 * S, 0.072 * S, 3, 2.6),
        matGlass,
        false
    ));
    frontGlass.position.set(0, 0, L.visorZ + L.visorD * 0.5 + 0.010 * S);
    headsetGroup.add(frontGlass);

    // Front Status Light Strip (<= 10% emissive accent)
    const statusBar = markNamedPart(makeMesh(
        'vr_front_status_bar',
        makeRoundedBox(L.visorW * 0.32, 0.016 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matGlow,
        false
    ));
    statusBar.position.set(0, -L.visorH * 0.34, L.visorZ + L.visorD * 0.5 + 0.018 * S);
    headsetGroup.add(statusBar);

    // 4 Stereo Passthrough & Depth Tracking Cameras
    const camBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rCam, 0],
        [L.rCam, 0.022 * S],
        [L.rCam * 0.78, 0.028 * S],
        [0, 0.028 * S]
    ], 14);
    const camGlassGeo = new THREE.SphereGeometry(L.rCam * 0.68, 12, 8);
    const camCoords = [
        ['fl', -0.22 * S, 0.04 * S, 0.0],
        ['fr', 0.22 * S, 0.04 * S, 0.0],
        ['bl', -0.26 * S, -0.095 * S, 0.16],
        ['br', 0.26 * S, -0.095 * S, 0.16]
    ];
    for (const [tag, cx, cy, tiltX] of camCoords) {
        const camRing = makeMesh(`vr_cam_bezel_${tag}`, camBezelGeo, matMetal);
        camRing.rotation.set(Math.PI * 0.5 + tiltX, 0, 0);
        camRing.position.set(cx, cy, L.visorZ + L.visorD * 0.5 - 0.016 * S);
        const camLens = makeMesh(`vr_cam_lens_${tag}`, camGlassGeo, matOptic, false);
        camLens.position.set(cx, cy - Math.sin(tiltX) * 0.008 * S, L.visorZ + L.visorD * 0.5 + 0.008 * S);
        headsetGroup.add(camRing, camLens);
    }
    camBezelGeo.dispose();
    camGlassGeo.dispose();

    // Top Cooling Vent Grille + Digital Crown Dial + Capture Button
    const topVent = markNamedPart(makeMesh(
        'vr_top_thermal_vent',
        makeRecessedPanel(L.visorW * 0.44, 0.032 * S, L.visorD * 0.34, 0.016 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }),
        matDark
    ));
    topVent.position.set(0, L.visorH * 0.5 - 0.008 * S, L.visorZ - 0.02 * S);
    headsetGroup.add(topVent);

    const crownDialGeo = makeLatheProfile([
        [0, 0],
        [0.034 * S, 0],
        [0.038 * S, 0.012 * S],
        [0.038 * S, 0.032 * S],
        [0.030 * S, 0.038 * S],
        [0, 0.038 * S]
    ], 14);
    const crownDial = markNamedPart(makeMesh('vr_digital_crown', crownDialGeo, matMetal));
    crownDial.position.set(-0.24 * S, L.visorH * 0.5 - 0.006 * S, L.visorZ - 0.04 * S);
    headsetGroup.add(crownDial);
    crownDialGeo.dispose();

    const captureBtn = makeMesh(
        'vr_capture_button',
        makeRoundedBox(0.068 * S, 0.022 * S, 0.032 * S, 0.008 * S, 2, 2.4),
        matMetal
    );
    captureBtn.position.set(0.24 * S, L.visorH * 0.5 - 0.004 * S, L.visorZ - 0.04 * S);
    headsetGroup.add(captureBtn);

    // Bottom Ventilation Louvers + IPD Slider
    const botVent = makeMesh(
        'vr_bottom_vent',
        makeRecessedPanel(L.visorW * 0.46, 0.028 * S, L.visorD * 0.28, 0.014 * S, 0.015 * S, 0.005 * S, { upAxis: '-y' }),
        matDark
    );
    botVent.position.set(0, -L.visorH * 0.5 + 0.006 * S, L.visorZ + 0.01 * S);
    headsetGroup.add(botVent);

    const ipdSlider = makeMesh(
        'vr_ipd_slider',
        makeRoundedBox(0.10 * S, 0.022 * S, 0.030 * S, 0.007 * S, 2, 2.4),
        matMetal
    );
    ipdSlider.position.set(-0.18 * S, -L.visorH * 0.5 - 0.002 * S, L.visorZ - 0.05 * S);
    headsetGroup.add(ipdSlider);

    // ---- 3. Soft Facial Interface Gasket & Internal Pancake Lenses (BACK 3/4 Detail) ----
    const gasketZ = L.visorZ - L.visorD * 0.5 - 0.045 * S;
    const facialGasket = markNamedPart(makeMesh(
        'vr_facial_gasket',
        makeRoundedBox(L.visorW * 0.90, L.visorH * 0.88, 0.12 * S, 0.055 * S, 3, 2.5),
        matGasket
    ));
    facialGasket.position.set(0, 0, gasketZ);
    headsetGroup.add(facialGasket);

    const innerCavity = makeMesh(
        'vr_optical_cavity',
        makeRecessedPanel(L.visorW * 0.72, L.visorH * 0.68, 0.068 * S, 0.026 * S, 0.042 * S, 0.008 * S, { upAxis: '-z' }),
        matDark
    );
    innerCavity.position.set(0, 0, gasketZ - 0.038 * S);
    headsetGroup.add(innerCavity);

    const noseBridgePad = makeMesh(
        'vr_nose_bridge_pad',
        makeRoundedBox(0.11 * S, 0.082 * S, 0.058 * S, 0.022 * S, 2, 2.4),
        matDark
    );
    noseBridgePad.position.set(0, -L.visorH * 0.34, gasketZ - 0.032 * S);
    headsetGroup.add(noseBridgePad);

    // Twin Internal Pancake Fresnel Lenses
    const lensRingGeo = makeLatheProfile([
        [0, 0],
        [L.rLens, 0],
        [L.rLens, 0.026 * S],
        [L.rLens * 0.84, 0.034 * S],
        [0, 0.034 * S]
    ], 16);
    const lensGlassGeo = new THREE.SphereGeometry(L.rLens * 0.78, 14, 10);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const lx = sx * 0.145 * S;
        const lensBezel = markNamedPart(makeMesh(`vr_pancake_bezel_${tag}`, lensRingGeo, matDark));
        lensBezel.rotation.x = -Math.PI * 0.5;
        lensBezel.position.set(lx, 0.012 * S, gasketZ - 0.026 * S);
        const lensGlass = makeMesh(`vr_pancake_lens_${tag}`, lensGlassGeo, matOptic, false);
        lensGlass.scale.set(1, 1, 0.36);
        lensGlass.position.set(lx, 0.012 * S, gasketZ - 0.054 * S);
        headsetGroup.add(lensBezel, lensGlass);
    }
    lensRingGeo.dispose();
    lensGlassGeo.dispose();

    // ---- 4. Side Rigid Audio Arms, Hinges & Head Strap Architecture ----
    const hingeCapGeo = makeLatheProfile([
        [0, 0],
        [0.052 * S, 0],
        [0.056 * S, 0.018 * S],
        [0.044 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 14);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const arm = markNamedPart(makeMesh(
            `vr_side_arm_${tag}`,
            makeTaperedTube(
                [
                    [sx * (L.visorW * 0.48), 0.008 * S, L.visorZ - 0.02 * S],
                    [sx * (L.armHalfX + 0.018 * S), 0.014 * S, L.visorZ - 0.24 * S],
                    [sx * (L.armHalfX - 0.012 * S), 0.010 * S, L.strapRearZ + 0.14 * S]
                ],
                [0.042 * S, 0.038 * S, 0.034 * S],
                12,
                8,
                { profile: 'strap', aspect: 0.36, widthHint: [0, 1, 0] }
            ),
            matShell
        ));
        headsetGroup.add(arm);

        const hingeCap = makeMesh(`vr_hinge_cap_${tag}`, hingeCapGeo, matMetal);
        hingeCap.rotation.z = -sx * Math.PI * 0.5;
        hingeCap.position.set(sx * (L.visorW * 0.49), 0.008 * S, L.visorZ - 0.03 * S);
        headsetGroup.add(hingeCap);
    }
    hingeCapGeo.dispose();

    // Asymmetric Left-Arm USB-C Power Port & Cable Clip (Macro Asymmetry)
    const powerPort = makeMesh(
        'vr_power_port_l',
        makeRoundedBox(0.032 * S, 0.044 * S, 0.072 * S, 0.009 * S, 2, 2.4),
        matMetal
    );
    powerPort.position.set(L.armHalfX + 0.024 * S, 0.008 * S, L.visorZ - 0.32 * S);
    headsetGroup.add(powerPort);

    // Rear Contoured Knit Headband (Horizontal XZ Arch with widthHint: [0, 1, 0])
    const rearBand = markNamedPart(makeMesh(
        'vr_rear_headband',
        makeTaperedTube(
            [
                [L.armHalfX - 0.012 * S, 0.010 * S, L.strapRearZ + 0.16 * S],
                [L.armHalfX * 0.72, 0.014 * S, L.strapRearZ + 0.03 * S],
                [0, 0.018 * S, L.strapRearZ],
                [-L.armHalfX * 0.72, 0.014 * S, L.strapRearZ + 0.03 * S],
                [-L.armHalfX + 0.012 * S, 0.010 * S, L.strapRearZ + 0.16 * S]
            ],
            [0.036 * S, 0.056 * S, 0.068 * S, 0.056 * S, 0.036 * S],
            18,
            10,
            { profile: 'strap', aspect: 0.34, widthHint: [0, 1, 0] }
        ),
        matGasket
    ));
    headsetGroup.add(rearBand);

    // Rear Battery Counterweight + Knurled Fit Dial (BACK 3/4 Hero Detail)
    const rearHousing = markNamedPart(makeMesh(
        'vr_rear_battery_module',
        makeRoundedBox(0.26 * S, 0.15 * S, 0.064 * S, 0.026 * S, 2, 2.5),
        matShell
    ));
    rearHousing.position.set(0, 0.018 * S, L.strapRearZ - 0.020 * S);
    headsetGroup.add(rearHousing);

    const fitDialGeo = makeLatheProfile([
        [0, 0],
        [L.rDial, 0],
        [L.rDial * 1.04, 0.016 * S],
        [L.rDial * 0.96, 0.036 * S],
        [L.rDial * 0.72, 0.044 * S],
        [0, 0.044 * S]
    ], 16);
    const fitDial = markNamedPart(makeMesh('vr_rear_fit_dial', fitDialGeo, matMetal));
    fitDial.rotation.x = -Math.PI * 0.5;
    fitDial.position.set(0, 0.018 * S, L.strapRearZ - 0.042 * S);
    headsetGroup.add(fitDial);
    fitDialGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = -1; i <= 1; i++) {
        const pip = makeMesh(`vr_battery_pip_${i + 2}`, pipGeo, matGlow, false);
        pip.position.set(i * 0.028 * S, 0.072 * S, L.strapRearZ - 0.052 * S);
        headsetGroup.add(pip);
    }
    pipGeo.dispose();

    // Top Overhead Stabilizer Strap (Longitudinal YZ Arch with widthHint: [1, 0, 0])
    const topStrap = markNamedPart(makeMesh(
        'vr_top_stabilizer_strap',
        makeTaperedTube(
            [
                [0, L.visorH * 0.44, L.visorZ - 0.08 * S],
                [0, L.visorH * 0.72, L.visorZ - 0.24 * S],
                [0, L.visorH * 0.74, -0.14 * S],
                [0, L.visorH * 0.48, L.strapRearZ + 0.08 * S],
                [0, 0.06 * S, L.strapRearZ - 0.01 * S]
            ],
            [0.038 * S, 0.046 * S, 0.048 * S, 0.044 * S, 0.036 * S],
            16,
            8,
            { profile: 'strap', aspect: 0.28, widthHint: [1, 0, 0] }
        ),
        matGasket
    ));
    headsetGroup.add(topStrap);

    // Structural Variant: Halo Pro Forehead Cushion + Dual Spatial Audio Pods
    if (strapStyle === 'halo_pro') {
        const haloPad = markNamedPart(makeMesh(
            'vr_halo_forehead_pad',
            makeRoundedBox(0.38 * S, 0.105 * S, 0.078 * S, 0.032 * S, 2, 2.5),
            matGasket
        ));
        haloPad.position.set(0, L.visorH * 0.56, L.visorZ - 0.14 * S);
        haloPad.rotation.x = -0.28;
        headsetGroup.add(haloPad);

        const haloBridge = makeMesh(
            'vr_halo_bridge_frame',
            makeRoundedBox(0.30 * S, 0.042 * S, 0.095 * S, 0.014 * S, 2, 2.5),
            matShell
        );
        haloBridge.position.set(0, L.visorH * 0.52, L.visorZ - 0.095 * S);
        haloBridge.rotation.x = -0.18;
        headsetGroup.add(haloBridge);

        const podBodyGeo = makeLatheProfile([
            [0, 0],
            [L.rPod * 0.86, 0],
            [L.rPod, 0.018 * S],
            [L.rPod * 0.94, 0.044 * S],
            [L.rPod * 0.62, 0.056 * S],
            [0, 0.056 * S]
        ], 16);
        for (const [tag, sx] of [['l', 1], ['r', -1]]) {
            const podArm = makeStrutBetween(
                `vr_audio_stem_${tag}`,
                [sx * (L.armHalfX + 0.012 * S), 0.012 * S, -0.08 * S],
                [sx * (L.armHalfX + 0.030 * S), -0.075 * S, -0.11 * S],
                [0.016 * S, 0.014 * S],
                matMetal,
                { embedA: 0.012 * S, embedB: 0.012 * S, radialSeg: 8, parent: headsetGroup }
            );
            const podHousing = markNamedPart(makeMesh(`vr_audio_pod_${tag}`, podBodyGeo, matShell));
            podHousing.rotation.z = -sx * Math.PI * 0.5;
            podHousing.position.set(sx * (L.armHalfX + 0.002 * S), -0.085 * S, -0.11 * S);

            const podGrille = makeMesh(
                `vr_audio_grille_${tag}`,
                makeRoundedBox(0.014 * S, L.rPod * 1.15, L.rPod * 1.15, 0.006 * S, 2, 2.4),
                matDark
            );
            podGrille.position.set(sx * (L.armHalfX + 0.054 * S), -0.085 * S, -0.11 * S);
            headsetGroup.add(podArm, podHousing, podGrille);
        }
        podBodyGeo.dispose();
    }

    // ---- 5. Floating Spatial Calibration Core & Orbital Ring (Showcase Motion) ----
    const holoY = L.headsetY + L.visorH * 0.98 + 0.12 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, holoY, L.visorZ * 0.2], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    const holoPrism = makeMesh(
        'vr_spatial_holo_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0))),
        matGlow,
        false
    );
    holoPrism.userData.allowFloat = true;
    corePivot.add(holoPrism);

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, holoY, L.visorZ * 0.2], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(0.115 * S, 0.009 * S, 8, 28);
    const holoRing = makeMesh('vr_spatial_orbit_ring', ringGeo, matMetal, false);
    holoRing.rotation.set(0.55, 0, 0.25);
    holoRing.userData.allowFloat = true;
    ringPivot.add(holoRing);
    ringGeo.dispose();

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, holoY + 0.16 * S, L.visorZ * 0.2], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(headsetGroup, { name: 'col_vr_headset', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (plinthGroup) {
        addAutoCollider(plinthGroup, { name: 'col_vr_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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