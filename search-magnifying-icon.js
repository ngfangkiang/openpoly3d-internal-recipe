// Asset: search_magnifying_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Style: vinyl_chibi / apple_minimal_saas

export const meta = {
    id: 'search_magnifying_icon',
    name: 'Search Magnifying Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'ui_search'],
    sceneTags: ['ui', 'icon', 'search', 'magnifying_glass', 'saas', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'midnight_gold', 'mint_ceramic'] },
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
            label: 'Floating Mint Glyph',
            values: { colorway: 'mint_ceramic', accentColor: '', extrudeDepth: 0.14, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Midnight Gold',
            values: { colorway: 'midnight_gold', accentColor: '', extrudeDepth: 0.26, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Scan Telemetry',
            values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.22, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Desk Loupe',
            values: { colorway: 'midnight_gold', accentColor: '#FF9E2C', extrudeDepth: 0.22, hasPedestal: true, hasOrbitRing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['settings_gear_icon', 'notification_bell_icon', 'cloud_sync_icon', 'analytics_bar_chart_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'midnight_gold', 'mint_ceramic'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { frame: '#E6EEF7', metal: '#2F6FD6', grip: '#323A46', plinth: '#222732', glass: '#8FD3F4', glow: '#00E5FF' },
        midnight_gold: { frame: '#2E3440', metal: '#D4A24C', grip: '#4A3728', plinth: '#1E2026', glass: '#AEE3F8', glow: '#FF9E2C' },
        mint_ceramic: { frame: '#ECF8F4', metal: '#3B8C5A', grip: '#3A4A46', plinth: '#24302E', glass: '#9CE6DC', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const tiltZ = -0.58;
    const plinthHVal = 0.16 * S;
    const lensYVal = hasPedestal ? (plinthHVal + 0.78 * S) : (0.18 * S);
    const lensXVal = -0.14 * S;
    const neckLocalY = -0.35 * S;
    const sinT = Math.sin(-tiltZ);
    const cosT = Math.cos(-tiltZ);

    const L = strictLayout({
        S,
        tiltZ,
        plinthW: 0.78 * S,
        plinthH: plinthHVal,
        plinthD: 0.54 * S,
        lensX: lensXVal,
        lensY: lensYVal,
        rOuter: 0.32 * S,
        rInner: 0.22 * S,
        ringD: extrudeDepth * S,
        rLens: 0.228 * S,
        lensThick: Math.min(0.055 * S, extrudeDepth * S * 0.32),
        rReticle: 0.145 * S,
        rHandle: 0.056 * S,
        handleLen: 0.44 * S,
        neckLocalY,
        neckWorldX: lensXVal + Math.abs(neckLocalY) * sinT,
        neckWorldY: lensYVal - Math.abs(neckLocalY) * cosT,
        rOrbit: 0.45 * S
    });

    const matFrame = makeMat('mat_ui_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.60, hdrClearcoatRoughness: 0.18
    });
    const matMetal = makeMat('mat_ui_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_ui_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matPlinth = makeMat('mat_ui_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_ui_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide,
        hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.06, renderOrder: 4
    });
    const matGlow = makeMat('mat_ui_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ui_frame) matByName.mat_ui_frame.color.set(p.frame);
        if (matByName.mat_ui_metal) matByName.mat_ui_metal.color.set(p.metal);
        if (matByName.mat_ui_grip) matByName.mat_ui_grip.color.set(p.grip);
        if (matByName.mat_ui_plinth) matByName.mat_ui_plinth.color.set(p.plinth);
        if (matByName.mat_ui_glass) matByName.mat_ui_glass.color.set(p.glass);
        if (matByName.mat_ui_glow) {
            matByName.mat_ui_glow.color.set(g);
            setDayEmissive(matByName.mat_ui_glow, g, 0.35);
            setNightEmissive(matByName.mat_ui_glow, g, 1.45);
        }
    });

    const magTiltGroup = makeGroup('magnifier_tilt_offset');
    magTiltGroup.position.set(L.lensX, L.lensY, 0);
    magTiltGroup.rotation.set(0, 0, L.tiltZ);
    animGroup.add(magTiltGroup);

    const ringPts = lodSeg(32, 18);
    const outerCircle = [];
    const innerCircle = [];
    for (let i = 0; i < ringPts; i++) {
        const a = (i / ringPts) * Math.PI * 2;
        outerCircle.push([Math.cos(a) * L.rOuter, Math.sin(a) * L.rOuter]);
        innerCircle.push([Math.cos(-a) * L.rInner, Math.sin(-a) * L.rInner]);
    }

    const bezelGeo = makeBeveledExtrude(outerCircle, L.ringD, 0.022 * S, {
        axis: 'z', bevelSegments: 3, smoothBevel: true, holes: [innerCircle]
    });
    const bezelOuter = markNamedPart(makeMesh('mag_bezel_outer', bezelGeo, matFrame));
    magTiltGroup.add(bezelOuter);

    const innerTrimGeo = new THREE.TorusGeometry(L.rInner + 0.012 * S, 0.016 * S, lodSeg(10, 6), lodSeg(28, 16));
    const innerTrimF = markNamedPart(makeMesh('mag_bezel_rim_f', innerTrimGeo, matMetal));
    innerTrimF.position.z = L.ringD * 0.5 + 0.002 * S;
    const innerTrimB = makeMesh('mag_bezel_rim_b', innerTrimGeo, matMetal);
    innerTrimB.position.z = -L.ringD * 0.5 - 0.002 * S;
    magTiltGroup.add(innerTrimF, innerTrimB);
    innerTrimGeo.dispose();

    const lensProfile = [
        [0, -L.lensThick],
        [L.rLens * 0.45, -L.lensThick * 0.86],
        [L.rLens * 0.85, -L.lensThick * 0.48],
        [L.rLens, -L.lensThick * 0.14],
        [L.rLens, L.lensThick * 0.14],
        [L.rLens * 0.85, L.lensThick * 0.48],
        [L.rLens * 0.45, L.lensThick * 0.86],
        [0, L.lensThick]
    ];
    const lensGeo = makeLatheProfile(lensProfile, lodSeg(28, 16));
    const lensMesh = markNamedPart(makeMesh('mag_lens_glass', lensGeo, matGlass, false));
    lensMesh.rotation.x = Math.PI * 0.5;
    magTiltGroup.add(lensMesh);

    const lugGeo = makeRoundedBox(0.068 * S, 0.044 * S, L.ringD * 0.78, 0.012 * S, 2, roleProfile.smoothness);
    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    const lugAngles = [
        { tag: 'top', ang: Math.PI * 0.5 },
        { tag: 'l', ang: Math.PI },
        { tag: 'r', ang: 0 }
    ];
    for (const cfg of lugAngles) {
        const lx = Math.cos(cfg.ang) * (L.rOuter + 0.006 * S);
        const ly = Math.sin(cfg.ang) * (L.rOuter + 0.006 * S);
        const lug = makeMesh(`mag_bezel_lug_${cfg.tag}`, lugGeo, matMetal);
        lug.position.set(lx, ly, 0);
        lug.rotation.z = cfg.ang - Math.PI * 0.5;
        magTiltGroup.add(lug);

        const rx = Math.cos(cfg.ang) * (L.rOuter + 0.026 * S);
        const ry = Math.sin(cfg.ang) * (L.rOuter + 0.026 * S);
        const rivet = makeMesh(`mag_bezel_rivet_${cfg.tag}`, rivetGeo, matFrame);
        rivet.position.set(rx, ry, 0);
        magTiltGroup.add(rivet);
    }
    lugGeo.dispose();
    rivetGeo.dispose();

    const neckBolster = markNamedPart(makeMesh(
        'mag_neck_bolster',
        makeRoundedBox(0.118 * S, 0.115 * S, L.ringD * 0.76, 0.022 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    neckBolster.position.set(0, L.neckLocalY, 0);
    magTiltGroup.add(neckBolster);

    const neckRearVent = makeMesh(
        'mag_neck_rear_vent',
        makeRecessedPanel(0.072 * S, 0.068 * S, 0.028 * S, 0.010 * S, 0.014 * S, 0.004 * S),
        matPlinth
    );
    neckRearVent.rotation.y = Math.PI;
    neckRearVent.position.set(0, L.neckLocalY, -(L.ringD * 0.38) + 0.004 * S);
    magTiltGroup.add(neckRearVent);

    const ferruleYTop = L.neckLocalY - 0.035 * S;
    const ferruleProfile = [
        [0, -0.075 * S],
        [L.rHandle * 1.12, -0.075 * S],
        [L.rHandle * 1.18, -0.055 * S],
        [L.rHandle * 1.06, -0.018 * S],
        [L.rHandle * 1.24, 0],
        [0, 0]
    ];
    const ferruleMesh = markNamedPart(makeMesh('mag_ferrule_collar', makeLatheProfile(ferruleProfile, lodSeg(18, 12)), matFrame));
    ferruleMesh.position.set(0, ferruleYTop, 0);
    magTiltGroup.add(ferruleMesh);

    const handleTopY = ferruleYTop - 0.058 * S;
    const handleProfile = [
        [0, -L.handleLen],
        [L.rHandle * 0.92, -L.handleLen],
        [L.rHandle * 1.06, -L.handleLen * 0.78],
        [L.rHandle * 1.16, -L.handleLen * 0.45],
        [L.rHandle * 1.04, -L.handleLen * 0.12],
        [L.rHandle * 0.96, 0],
        [0, 0]
    ];
    const handleMesh = markNamedPart(makeMesh('mag_handle_body', makeLatheProfile(handleProfile, lodSeg(20, 12)), matGrip));
    handleMesh.position.set(0, handleTopY, 0);
    magTiltGroup.add(handleMesh);

    const gripRingGeo = new THREE.TorusGeometry(L.rHandle * 1.14, 0.010 * S, 8, lodSeg(18, 12));
    for (let i = 0; i < 3; i++) {
        const gy = handleTopY - L.handleLen * (0.24 + i * 0.24);
        const gRing = makeMesh(`mag_handle_ring_${i}`, gripRingGeo, matMetal);
        gRing.rotation.x = Math.PI * 0.5;
        gRing.position.set(0, gy, 0);
        magTiltGroup.add(gRing);
    }
    gripRingGeo.dispose();

    const ledPill = makeMesh(
        'mag_handle_led_pill',
        makeRoundedBox(0.022 * S, 0.072 * S, 0.018 * S, 0.007 * S, 2, 2.5),
        matGlow,
        false
    );
    ledPill.position.set(0, handleTopY - L.handleLen * 0.36, L.rHandle * 1.10);
    magTiltGroup.add(ledPill);

    const pommelTopY = handleTopY - L.handleLen + 0.012 * S;
    const pommelProfile = [
        [0, -0.072 * S],
        [L.rHandle * 0.52, -0.068 * S],
        [L.rHandle * 0.96, -0.044 * S],
        [L.rHandle * 1.04, -0.014 * S],
        [L.rHandle * 0.96, 0],
        [0, 0]
    ];
    const pommelMesh = markNamedPart(makeMesh('mag_handle_pommel', makeLatheProfile(pommelProfile, lodSeg(18, 12)), matMetal));
    pommelMesh.position.set(0, pommelTopY, 0);
    magTiltGroup.add(pommelMesh);

    const lanyardRing = makeMesh(
        'mag_handle_lanyard_ring',
        new THREE.TorusGeometry(0.028 * S, 0.0075 * S, 6, 16),
        matFrame
    );
    lanyardRing.position.set(0, pommelTopY - 0.076 * S, 0);
    magTiltGroup.add(lanyardRing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.lensX, L.lensY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const reticleRing = makeMesh(
        'mag_reticle_ring',
        new THREE.TorusGeometry(L.rReticle, 0.007 * S, 6, lodSeg(24, 14)),
        matGlow,
        false
    );
    reticleRing.userData.allowFloat = true;
    const reticleCore = makeMesh(
        'mag_reticle_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))),
        matGlow,
        false
    );
    reticleCore.userData.allowFloat = true;
    corePivot.add(reticleRing, reticleCore);

    const tickGeo = makeRoundedBox(0.012 * S, 0.036 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const tick = makeMesh(`mag_reticle_tick_${i}`, tickGeo, matGlow, false);
        tick.position.set(Math.cos(ang) * (L.rReticle + 0.012 * S), Math.sin(ang) * (L.rReticle + 0.012 * S), 0);
        tick.rotation.z = ang - Math.PI * 0.5;
        tick.userData.allowFloat = true;
        corePivot.add(tick);
    }
    tickGeo.dispose();

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthRearVent = makeMesh(
            'showcase_plinth_rear_vent',
            makeRecessedPanel(L.plinthW * 0.52, L.plinthH * 0.52, 0.032 * S, 0.016 * S, 0.016 * S, 0.005 * S),
            matGrip
        );
        plinthRearVent.rotation.y = Math.PI;
        plinthRearVent.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.010 * S);
        animGroup.add(plinthRearVent);

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.095 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_search_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = '700 62px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SEARCH', 44, h * 0.48, w * 0.58);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(w - 132, h * 0.36, 86, 18);
            ctx2d.fillRect(w - 102, h * 0.58, 56, 14);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.28 * S, 0.070 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stemBotY = L.plinthH - 0.015 * S;
        const stemTopY = L.neckWorldY + 0.015 * S;
        const stemH = Math.max(0.12 * S, stemTopY - stemBotY);
        const stem = markNamedPart(makeMesh(
            'showcase_cradle_stem',
            makeRoundedBox(0.082 * S, stemH, 0.082 * S, 0.022 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        stem.position.set(L.neckWorldX, stemBotY + stemH * 0.5, 0);
        animGroup.add(stem);

        const stemBaseCollar = makeMesh(
            'showcase_stem_collar_bot',
            makeRoundedBox(0.17 * S, 0.038 * S, 0.17 * S, 0.014 * S, 2, roleProfile.smoothness),
            matFrame
        );
        stemBaseCollar.position.set(L.neckWorldX, L.plinthH + 0.015 * S, 0);
        const stemTopCollar = makeMesh(
            'showcase_stem_collar_top',
            makeRoundedBox(0.135 * S, 0.044 * S, 0.135 * S, 0.014 * S, 2, roleProfile.smoothness),
            matFrame
        );
        stemTopCollar.position.set(L.neckWorldX, L.neckWorldY - 0.022 * S, 0);
        animGroup.add(stemBaseCollar, stemTopCollar);
    }

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [L.lensX, L.lensY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
        }));
        const ringTilt = makeGroup('orbit_ring_tilt_offset');
        ringTilt.rotation.set(0.42, 0, 0.24);
        ringPivot.add(ringTilt);

        const orbitTrack = makeMesh(
            'showcase_orbit_ring',
            new THREE.TorusGeometry(L.rOrbit, 0.015 * S, 8, lodSeg(30, 18)),
            matMetal
        );
        orbitTrack.userData.allowFloat = true;
        ringTilt.add(orbitTrack);

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
        for (const sx of [-1, 1]) {
            const bead = makeMesh(`showcase_orbit_node_${sx > 0 ? 'l' : 'r'}`, beadGeo, matGlow, false);
            bead.position.set(sx * L.rOrbit, 0, 0);
            bead.userData.allowFloat = true;
            ringTilt.add(bead);
        }
        beadGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [L.lensX, L.lensY + L.rOuter + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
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