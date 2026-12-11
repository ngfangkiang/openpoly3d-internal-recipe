// Asset: float_globe | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: #9 web3d_showcase | Rig: handheld_showcase | Magnetic Levitating Globe

export const meta = {
    id: 'float_globe',
    name: 'Magnetic Floating Globe',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.62,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['web3d_showcase', 'orbital_icon', 'science_display'],
    sceneTags: ['globe', 'earth', 'levitating', 'magnetic', 'science', 'education', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'ocean_atlas',
            options: ['ocean_atlas', 'obsidian_gold', 'holo_cyan']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        globeRadius: {
            type: 'number',
            group: 'proportion',
            default: 0.30,
            min: 0.24,
            max: 0.36,
            step: 0.03
        },
        orbitRingCount: {
            type: 'number',
            group: 'structure',
            default: 2,
            min: 0,
            max: 3,
            step: 1
        },
        hasCFrame: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Ocean Atlas Mag-Lev',
            values: { colorway: 'ocean_atlas', accentColor: '', globeRadius: 0.30, orbitRingCount: 2, hasCFrame: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Induction Puck',
            values: { colorway: 'holo_cyan', accentColor: '', globeRadius: 0.24, orbitRingCount: 0, hasCFrame: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Obsidian Orrery',
            values: { colorway: 'obsidian_gold', accentColor: '', globeRadius: 0.36, orbitRingCount: 3, hasCFrame: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Telemetry Globe',
            values: { colorway: 'holo_cyan', accentColor: '#00E5FF', globeRadius: 0.33, orbitRingCount: 3, hasCFrame: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Free-Float Desk Globe',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', globeRadius: 0.30, orbitRingCount: 2, hasCFrame: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'brass_armillary_sphere',
        'hologram_dna_helix',
        'magnetic_pendulum_desk',
        'glass_prism_spectrometer'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ocean_atlas', 'obsidian_gold', 'holo_cyan'], 'ocean_atlas');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const globeRadius = clamp(options.globeRadius, 0.24, 0.36, 0.30);
    const orbitRingCount = clampInt(options.orbitRingCount, 0, 3, 2);
    const hasCFrame = options.hasCFrame !== undefined ? Boolean(options.hasCFrame) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, globeRadius, orbitRingCount, hasCFrame, nightMode, scale: S });

    const PALETTES = {
        ocean_atlas: {
            frame: '#DCE4EC',
            metal: '#D4A24C',
            plinth: '#262C36',
            ocean: '#1E5FA8',
            land: '#4E9E56',
            grid: '#8FD3F4',
            glow: '#00E5FF',
            glass: '#8FD3F4'
        },
        obsidian_gold: {
            frame: '#2B303A',
            metal: '#D4A24C',
            plinth: '#1C2028',
            ocean: '#1B2230',
            land: '#C99A49',
            grid: '#E6C27A',
            glow: '#FF9E2C',
            glass: '#FFE2B3'
        },
        holo_cyan: {
            frame: '#E2EDF5',
            metal: '#7E98B0',
            plinth: '#1E2733',
            ocean: '#12385C',
            land: '#28B8A6',
            grid: '#00E5FF',
            glow: '#00E5FF',
            glass: '#7CE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ocean_atlas;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const rGlobe = globeRadius * S;
    const plinthH = 0.14 * S;
    const rPlinth = Math.max(0.32 * S, rGlobe * 1.12);
    const levGap = 0.14 * S;
    const globeCenterY = plinthH + levGap + rGlobe;
    const cFrameBackZ = -(rGlobe + 0.17 * S);
    const cFrameTopY = globeCenterY + rGlobe + 0.15 * S;
    const topSocketY = (hasCFrame ? cFrameTopY + 0.10 * S : globeCenterY + rGlobe + 0.14 * S);

    const L = strictLayout({
        S,
        rGlobe,
        plinthH,
        rPlinth,
        levGap,
        globeCenterY,
        cFrameBackZ,
        cFrameTopY,
        topSocketY,
        rRing1: rGlobe + 0.068 * S,
        rRing2: rGlobe + 0.118 * S,
        rRing3: rGlobe + 0.092 * S,
        orbitRingCount,
        hasCFrame
    });

    const matFrame = makeMat('mat_globe_frame', 'primary_surface', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.12,
        hdrClearcoat: 0.55,
        hdrClearcoatRoughness: 0.18
    });
    const matMetal = makeMat('mat_globe_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_globe_plinth', 'secondary_trim', {
        color: pal.plinth,
        roughness: 0.86,
        metalness: 0.03,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_globe_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.08,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
        side: THREE.FrontSide,
        transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_globe_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGlobeMap = makeCanvasDecal('mat_globe_map', (ctx2d, w, h) => {
        const grad = ctx2d.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#DCEEF8');
        grad.addColorStop(0.10, pal.ocean);
        grad.addColorStop(0.50, pal.ocean);
        grad.addColorStop(0.90, pal.ocean);
        grad.addColorStop(1, '#DCEEF8');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = pal.grid;
        ctx2d.globalAlpha = 0.26;
        ctx2d.lineWidth = 1.5;
        for (let i = 1; i < 12; i++) {
            const x = (w / 12) * i;
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x, h);
            ctx2d.stroke();
        }
        for (let j = 1; j < 6; j++) {
            const y = (h / 6) * j;
            ctx2d.beginPath();
            ctx2d.moveTo(0, y);
            ctx2d.lineTo(w, y);
            ctx2d.stroke();
        }
        ctx2d.globalAlpha = 1.0;

        const drawPoly = (pts) => {
            ctx2d.beginPath();
            pts.forEach(([px, py], idx) => {
                if (idx === 0) ctx2d.moveTo(px * w, py * h);
                else ctx2d.lineTo(px * w, py * h);
            });
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.stroke();
        };

        ctx2d.fillStyle = pal.land;
        ctx2d.strokeStyle = pal.grid;
        ctx2d.lineWidth = 2;
        drawPoly([[0.10, 0.20], [0.24, 0.16], [0.30, 0.28], [0.24, 0.42], [0.16, 0.38], [0.11, 0.30]]);
        drawPoly([[0.23, 0.46], [0.31, 0.50], [0.34, 0.64], [0.28, 0.78], [0.24, 0.72], [0.21, 0.56]]);
        drawPoly([[0.46, 0.18], [0.64, 0.15], [0.84, 0.20], [0.88, 0.36], [0.76, 0.46], [0.64, 0.44], [0.54, 0.36], [0.46, 0.32]]);
        drawPoly([[0.47, 0.39], [0.58, 0.40], [0.62, 0.54], [0.56, 0.72], [0.50, 0.70], [0.45, 0.52]]);
        drawPoly([[0.76, 0.58], [0.88, 0.56], [0.90, 0.70], [0.80, 0.72], [0.74, 0.65]]);

        ctx2d.fillStyle = glowHex;
        const hubs = [[0.22, 0.30], [0.28, 0.58], [0.52, 0.27], [0.54, 0.48], [0.74, 0.32], [0.82, 0.36], [0.83, 0.64]];
        for (const [hx, hy] of hubs) {
            ctx2d.beginPath();
            ctx2d.arc(hx * w, hy * h, 4.5, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.34,
        metalness: 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_globe_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EAF4FF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('MAG-LEV ATLAS', 32, 66, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('TILT 23.4 DEG  |  9.81 m/s2', 32, 118, w - 64);
    }, {
        width: 512,
        height: 160,
        transparent: false,
        roughness: 0.22,
        metalness: 0.06,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ocean_atlas;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_globe_frame) matByName.mat_globe_frame.color.set(p.frame);
        if (matByName.mat_globe_metal) matByName.mat_globe_metal.color.set(p.metal);
        if (matByName.mat_globe_plinth) matByName.mat_globe_plinth.color.set(p.plinth);
        if (matByName.mat_globe_glass) matByName.mat_globe_glass.color.set(p.glass);
        if (matByName.mat_globe_glow) {
            matByName.mat_globe_glow.color.set(g);
            setDayEmissive(matByName.mat_globe_glow, g, 0.35);
            setNightEmissive(matByName.mat_globe_glow, g, 1.55);
        }
        if (matByName.mat_globe_map) {
            setDayEmissive(matByName.mat_globe_map, g, 0.08);
            setNightEmissive(matByName.mat_globe_map, g, 0.55);
        }
        if (matByName.mat_globe_plaque_decal) {
            setDayEmissive(matByName.mat_globe_plaque_decal, g, 0.28);
            setNightEmissive(matByName.mat_globe_plaque_decal, g, 1.25);
        }
    });

    // ---- 1. Magnetic Induction Plinth Base ----
    const plinthProfile = [
        [0, 0.018 * S],
        [L.rPlinth * 0.96, 0.018 * S],
        [L.rPlinth, 0.032 * S],
        [L.rPlinth * 0.98, L.plinthH * 0.62],
        [L.rPlinth * 0.88, L.plinthH * 0.86],
        [L.rPlinth * 0.80, L.plinthH],
        [0, L.plinthH]
    ];
    const plinth = markNamedPart(makeMesh(
        'globe_induction_plinth',
        makeLatheProfile(plinthProfile, lodSeg(28, 16)),
        matPlinth
    ));
    animGroup.add(plinth);

    const collarGeo = new THREE.TorusGeometry(L.rPlinth * 0.94, 0.014 * S, 8, lodSeg(28, 16));
    const plinthCollar = markNamedPart(makeMesh('globe_plinth_collar', collarGeo, matMetal));
    plinthCollar.rotation.x = Math.PI * 0.5;
    plinthCollar.position.set(0, L.plinthH * 0.66, 0);
    animGroup.add(plinthCollar);

    const footGeo = makeRoundedBox(0.085 * S, 0.026 * S, 0.085 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const foot = makeMesh(`globe_plinth_foot_${i + 1}`, footGeo, matMetal);
        foot.position.set(Math.cos(ang) * L.rPlinth * 0.74, 0.013 * S, Math.sin(ang) * L.rPlinth * 0.74);
        foot.rotation.y = -ang;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const emitterRimGeo = new THREE.TorusGeometry(L.rPlinth * 0.50, 0.015 * S, 8, lodSeg(24, 14));
    const emitterRim = markNamedPart(makeMesh('globe_emitter_rim', emitterRimGeo, matFrame));
    emitterRim.rotation.x = Math.PI * 0.5;
    emitterRim.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(emitterRim);

    const emitterCoilGeo = new THREE.TorusGeometry(L.rPlinth * 0.36, 0.012 * S, 8, lodSeg(24, 14));
    const emitterCoil = markNamedPart(makeMesh('globe_emitter_coil', emitterCoilGeo, matGlow, false));
    emitterCoil.rotation.x = Math.PI * 0.5;
    emitterCoil.position.set(0, L.plinthH + 0.009 * S, 0);
    animGroup.add(emitterCoil);

    const emitterPadProfile = [
        [0, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.28, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.25, L.plinthH + 0.012 * S],
        [0, L.plinthH + 0.012 * S]
    ];
    const emitterPad = makeMesh('globe_emitter_pad', makeLatheProfile(emitterPadProfile, lodSeg(20, 12)), matPlinth);
    animGroup.add(emitterPad);

    // Front Telemetry Plaque Console (mounted via mountOnBounds + mountSurfaceDecal)
    const plaqueHousing = markNamedPart(makeMesh(
        'globe_plaque_bezel',
        makeRoundedBox(0.28 * S, 0.082 * S, 0.044 * S, 0.011 * S, 2, 2.55),
        matFrame
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, -0.008 * S, 0], animGroup);
    mountSurfaceDecal('globe_plaque_face', plaqueHousing, matPlaque, [0.24 * S, 0.058 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Rear Power & Calibration Panel (Back 3/4 polish)
    const rearPanel = markNamedPart(makeMesh(
        'globe_rear_vent_bay',
        makeRecessedPanel(0.20 * S, 0.068 * S, 0.036 * S, 0.016 * S, 0.014 * S, 0.006 * S),
        matFrame
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.plinthH * 0.50, -(L.rPlinth * 0.94));
    animGroup.add(rearPanel);

    const dialProfile = [
        [0, 0],
        [0.022 * S, 0],
        [0.022 * S, 0.018 * S],
        [0.016 * S, 0.022 * S],
        [0, 0.022 * S]
    ];
    const rearDial = makeMesh('globe_rear_cal_dial', makeLatheProfile(dialProfile, 12), matMetal);
    rearDial.rotation.x = -Math.PI * 0.5;
    rearDial.position.set(0.052 * S, L.plinthH * 0.50, -(L.rPlinth * 0.96));
    animGroup.add(rearDial);

    const rearLed = makeMesh('globe_rear_status_led', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
    rearLed.position.set(-0.055 * S, L.plinthH * 0.50, -(L.rPlinth * 0.962));
    animGroup.add(rearLed);

    // ---- 2. Optional Cantilevered C-Frame Magnetic Arch ----
    if (L.hasCFrame) {
        const cArmPts = [
            [0, L.plinthH * 0.55, -(L.rPlinth * 0.62)],
            [0, L.plinthH * 0.85, L.cFrameBackZ * 0.84],
            [0, L.globeCenterY - L.rGlobe * 0.58, L.cFrameBackZ],
            [0, L.globeCenterY, L.cFrameBackZ - 0.03 * S],
            [0, L.globeCenterY + L.rGlobe * 0.68, L.cFrameBackZ * 0.94],
            [0, L.cFrameTopY, L.cFrameBackZ * 0.45],
            [0, L.cFrameTopY + 0.02 * S, 0]
        ];
        const cArmRadii = [0.054 * S, 0.048 * S, 0.042 * S, 0.040 * S, 0.038 * S, 0.034 * S, 0.030 * S];
        const cArmGeo = bakeConvexEdgeHighlight(makeTaperedTube(cArmPts, cArmRadii, lodSeg(30, 18), 10, {
            profile: 'rect',
            aspect: 1.55,
            widthHint: [1, 0, 0],
            capEnds: true
        }));
        const cArmMesh = markNamedPart(makeMesh('globe_c_frame_arch', cArmGeo, matFrame));
        animGroup.add(cArmMesh);

        const spineMount = makeMesh(
            'globe_c_frame_spine_collar',
            makeRoundedBox(0.14 * S, 0.11 * S, 0.12 * S, 0.018 * S, 2, roleProfile.smoothness),
            matMetal
        );
        spineMount.position.set(0, L.plinthH * 0.78, -(L.rPlinth * 0.82));
        animGroup.add(spineMount);

        const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const rivet = makeMesh(`globe_spine_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
            rivet.position.set(sx * 0.068 * S, L.plinthH * 0.80, -(L.rPlinth * 0.82));
            animGroup.add(rivet);
        }
        rivetGeo.dispose();

        const topHeadProfile = [
            [0, 0],
            [0.064 * S, 0],
            [0.078 * S, 0.018 * S],
            [0.072 * S, 0.056 * S],
            [0.046 * S, 0.078 * S],
            [0, 0.082 * S]
        ];
        const topEmitterHead = markNamedPart(makeMesh(
            'globe_top_emitter_head',
            makeLatheProfile(topHeadProfile, lodSeg(22, 14)),
            matPlinth
        ));
        topEmitterHead.position.set(0, L.cFrameTopY - 0.048 * S, 0);
        animGroup.add(topEmitterHead);

        const topCollarGeo = new THREE.TorusGeometry(0.074 * S, 0.010 * S, 8, lodSeg(20, 12));
        const topCollar = makeMesh('globe_top_emitter_collar', topCollarGeo, matMetal);
        topCollar.rotation.x = Math.PI * 0.5;
        topCollar.position.set(0, L.cFrameTopY - 0.016 * S, 0);
        animGroup.add(topCollar);

        const topLedGeo = new THREE.TorusGeometry(0.046 * S, 0.008 * S, 8, lodSeg(20, 12));
        const topLed = makeMesh('globe_top_emitter_ring', topLedGeo, matGlow, false);
        topLed.rotation.x = Math.PI * 0.5;
        topLed.position.set(0, L.cFrameTopY - 0.048 * S, 0);
        animGroup.add(topLed);
    }

    // ---- 3. Levitating Terrestrial Globe (Zeroed core_pivot + 23.4 deg Offset) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.65 }
    }));

    const tiltOffset = makeOffsetGroup(corePivot, 'globe_tilt_offset', { rot: [0, 0, -0.408] });

    const sphereMesh = markNamedPart(makeMesh(
        'globe_earth_sphere',
        new THREE.SphereGeometry(L.rGlobe, lodSeg(30, 18), lodSeg(20, 12)),
        matGlobeMap
    ));
    sphereMesh.userData.allowFloat = true;
    tiltOffset.add(sphereMesh);

    const atmoMesh = makeMesh(
        'globe_atmosphere_shell',
        new THREE.SphereGeometry(L.rGlobe + 0.012 * S, lodSeg(24, 14), lodSeg(16, 10)),
        matGlass,
        false
    );
    atmoMesh.userData.allowFloat = true;
    tiltOffset.add(atmoMesh);

    const eqBandGeo = new THREE.TorusGeometry(L.rGlobe + 0.006 * S, 0.008 * S, 8, lodSeg(32, 18));
    const eqBand = markNamedPart(makeMesh('globe_equator_band', eqBandGeo, matMetal));
    eqBand.rotation.x = Math.PI * 0.5;
    eqBand.userData.allowFloat = true;
    tiltOffset.add(eqBand);

    const poleCapProfile = [
        [0, 0],
        [0.036 * S, 0],
        [0.030 * S, 0.014 * S],
        [0.012 * S, 0.030 * S],
        [0, 0.036 * S]
    ];
    const poleCapGeo = makeLatheProfile(poleCapProfile, 14);
    const northPole = makeMesh('globe_north_finial', poleCapGeo, matMetal);
    northPole.position.set(0, L.rGlobe - 0.006 * S, 0);
    northPole.userData.allowFloat = true;
    const southPole = makeMesh('globe_south_finial', poleCapGeo, matMetal);
    southPole.rotation.x = Math.PI;
    southPole.position.set(0, -(L.rGlobe - 0.006 * S), 0);
    southPole.userData.allowFloat = true;
    tiltOffset.add(northPole, southPole);

    const eqPipGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const pip = makeMesh(`globe_cardinal_pip_${i + 1}`, eqPipGeo, matGlow, false);
        pip.position.set(Math.cos(ang) * (L.rGlobe + 0.012 * S), 0, Math.sin(ang) * (L.rGlobe + 0.012 * S));
        pip.userData.allowFloat = true;
        tiltOffset.add(pip);
    }
    eqPipGeo.dispose();

    // ---- 4. Orbiting Astrolabe & Telemetry Rings (0..3) ----
    if (L.orbitRingCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.globeCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.65 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.38, 0, 0.24] });
        const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.010 * S, 8, lodSeg(32, 18));
        const ring1Mesh = makeMesh('globe_orbit_ring_1', ring1Geo, matMetal);
        ring1Mesh.rotation.x = Math.PI * 0.5;
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);

        const nodeGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const node = makeMesh(`globe_ring_1_node_${sx > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
            node.position.set(sx * L.rRing1, 0, 0);
            node.userData.allowFloat = true;
            ring1Offset.add(node);
        }
        nodeGeo.dispose();
    }

    if (L.orbitRingCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.globeCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.75 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [-0.46, 0.35, -0.28] });
        const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.008 * S, 8, lodSeg(36, 20));
        const ring2Mesh = makeMesh('globe_orbit_ring_2', ring2Geo, matFrame);
        ring2Mesh.rotation.x = Math.PI * 0.5;
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);

        const satCore = markNamedPart(makeMesh(
            'globe_orbit_satellite',
            makeRoundedBox(0.036 * S, 0.026 * S, 0.036 * S, 0.006 * S, 2, 2.4),
            matMetal
        ));
        satCore.position.set(L.rRing2, 0, 0);
        satCore.userData.allowFloat = true;
        ring2Offset.add(satCore);

        const wingGeo = makeRoundedBox(0.012 * S, 0.006 * S, 0.056 * S, 0.002 * S, 2, 2.4);
        for (const sz of [-1, 1]) {
            const wing = makeMesh(`globe_sat_wing_${sz > 0 ? 'f' : 'b'}`, wingGeo, matGlow, false);
            wing.position.set(L.rRing2, 0, sz * 0.044 * S);
            wing.userData.allowFloat = true;
            ring2Offset.add(wing);
        }
        wingGeo.dispose();
    }

    if (L.orbitRingCount >= 3) {
        const ring3Pivot = markNamedPart(mountPivotAtLocal('ring_3_pivot', animGroup, [0, L.globeCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.90 }
        }));
        const ring3Offset = makeOffsetGroup(ring3Pivot, 'ring_3_tilt_offset', { rot: [1.18, 0.25, 0.15] });
        const ring3Geo = new THREE.TorusGeometry(L.rRing3, 0.006 * S, 8, lodSeg(32, 18));
        const ring3Mesh = makeMesh('globe_orbit_ring_3', ring3Geo, matGlow, false);
        ring3Mesh.rotation.x = Math.PI * 0.5;
        ring3Mesh.userData.allowFloat = true;
        ring3Offset.add(ring3Mesh);
    }

    // ---- 5. Standard Showcase Socket & Analytical Collider ----
    addSocket('label_anchor', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, {
        name: 'col_float_globe_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });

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