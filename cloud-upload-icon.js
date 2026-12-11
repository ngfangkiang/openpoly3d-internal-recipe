// Asset: cloud_upload_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// 3D Cloud Upload Showcase with 3-layer beveled cumulus body, bobbing upload core, rear cooling fins & telemetry dock.
export const meta = {
    id: 'cloud_upload_icon',
    name: '3D Cloud Upload Showcase',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.70, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'cloud_sync'],
    sceneTags: ['ui', 'icon', 'cloud', 'upload', 'saas', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'mint_cloud', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.34, step: 0.04 },
        hasOrbitNodes: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SaaS Cobalt Upload', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.24, hasOrbitNodes: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mint Dock', values: { colorway: 'mint_cloud', accentColor: '', extrudeDepth: 0.18, hasOrbitNodes: false, hasPedestal: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Gold', values: { colorway: 'obsidian_gold', accentColor: '', extrudeDepth: 0.34, hasOrbitNodes: true, hasPedestal: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Sync Active', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.28, hasOrbitNodes: true, hasPedestal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Floating Cloud Badge', values: { colorway: 'mint_cloud', accentColor: '#3FB950', extrudeDepth: 0.22, hasOrbitNodes: true, hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cloud_download_icon', 'shield_security_badge', 'analytics_pie_widget', 'rocket_launch_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'mint_cloud', 'obsidian_gold'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.18, 0.34, 0.24);
    const hasOrbitNodes = options.hasOrbitNodes !== undefined ? Boolean(options.hasOrbitNodes) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasOrbitNodes, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { shell: '#EEF4FA', metal: '#2F6FD6', plinth: '#232934', glass: '#B5E2FA', glow: '#00E5FF' },
        mint_cloud: { shell: '#EBF7F3', metal: '#3B8C5A', plinth: '#222F32', glass: '#A7F3D0', glow: '#3FB950' },
        obsidian_gold: { shell: '#363C48', metal: '#D4A24C', plinth: '#1E2128', glass: '#FDE68A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.15 * S,
        plinthD: 0.52 * S,
        pillarH: 0.18 * S,
        cloudW: 1.08 * S,
        cloudH: 0.68 * S,
        cloudD: extrudeDepth * S,
        cloudCenterY: hasPedestal ? (0.15 + 0.16 + 0.30) * S : 0.0,
        rOrbit: 0.66 * S,
        rStud: 0.018 * S,
        rDataCore: 0.046 * S
    });

    const matShell = makeMat('mat_cloud_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.34, metalness: 0.06,
        hdrClearcoat: 0.55, clearcoatRoughness: 0.18, aoMode: 'warm'
    });
    const matMetal = makeMat('mat_cloud_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_cloud_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_cloud_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cloud_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cloud_shell) matByName.mat_cloud_shell.color.set(p.shell);
        if (matByName.mat_cloud_metal) matByName.mat_cloud_metal.color.set(p.metal);
        if (matByName.mat_cloud_plinth) matByName.mat_cloud_plinth.color.set(p.plinth);
        if (matByName.mat_cloud_glass) matByName.mat_cloud_glass.color.set(p.glass);
        if (matByName.mat_cloud_glow) {
            matByName.mat_cloud_glow.color.set(g);
            setDayEmissive(matByName.mat_cloud_glow, g, 0.38);
            setNightEmissive(matByName.mat_cloud_glow, g, 1.55);
        }
    });

    const cloudPoints = [
        [-0.38 * S, -0.30 * S],
        [0.38 * S, -0.30 * S],
        [0.50 * S, -0.24 * S],
        [0.54 * S, -0.10 * S],
        [0.49 * S, 0.04 * S],
        [0.36 * S, 0.11 * S],
        [0.28 * S, 0.14 * S],
        [0.22 * S, 0.29 * S],
        [0.06 * S, 0.38 * S],
        [-0.12 * S, 0.36 * S],
        [-0.24 * S, 0.24 * S],
        [-0.31 * S, 0.16 * S],
        [-0.46 * S, 0.12 * S],
        [-0.54 * S, -0.02 * S],
        [-0.51 * S, -0.19 * S],
        [-0.44 * S, -0.27 * S]
    ];

    const cloudBodyGeo = makeBeveledExtrude(cloudPoints, L.cloudD, 0.036 * S, {
        bevelSegments: 3, cornerRadius: 0.028 * S, smoothBevel: true
    });
    const cloudBody = markNamedPart(makeMesh('cloud_main_body', cloudBodyGeo, matShell));
    cloudBody.position.set(0, L.cloudCenterY, 0);
    animGroup.add(cloudBody);

    const lobeDefs = [
        { name: 'cloud_lobe_center', r: 0.21 * S, sx: 1.05, sy: 0.92, sz: 0.74, pos: [-0.02 * S, 0.14 * S, 0] },
        { name: 'cloud_lobe_left', r: 0.17 * S, sx: 1.02, sy: 0.90, sz: 0.70, pos: [-0.30 * S, -0.04 * S, 0] },
        { name: 'cloud_lobe_right', r: 0.16 * S, sx: 1.02, sy: 0.88, sz: 0.68, pos: [0.31 * S, -0.05 * S, 0] }
    ];
    for (const [idx, ld] of lobeDefs.entries()) {
        const lobeGeo = makeSmoothBlob(ld.r, {
            wSeg: 14, hSeg: 10, amp: 0.015, freq: 2.2,
            scaleX: ld.sx, scaleY: ld.sy, scaleZ: (L.cloudD * 0.56) / ld.r, seed: 11 + idx * 7
        });
        const lobe = makeMesh(ld.name, lobeGeo, matShell);
        lobe.position.set(ld.pos[0], L.cloudCenterY + ld.pos[1], ld.pos[2]);
        animGroup.add(lobe);
    }

    const frontFaceZ = L.cloudD * 0.5;
    const rearFaceZ = -L.cloudD * 0.5;

    const frontBay = markNamedPart(makeMesh(
        'cloud_front_recess_bay',
        makeRecessedPanel(0.46 * S, 0.42 * S, 0.052 * S, 0.032 * S, 0.034 * S, 0.008 * S),
        matPlinth
    ));
    frontBay.position.set(0, L.cloudCenterY - 0.04 * S, frontFaceZ - 0.006 * S);
    animGroup.add(frontBay);

    const bayRimTop = makeMesh('cloud_bay_trim_top', makeRoundedBox(0.36 * S, 0.022 * S, 0.026 * S, 0.007 * S, 2, roleProfile.smoothness), matMetal);
    bayRimTop.position.set(0, L.cloudCenterY + 0.175 * S, frontFaceZ + 0.018 * S);
    const bayRimBot = makeMesh('cloud_bay_trim_bot', makeRoundedBox(0.36 * S, 0.022 * S, 0.026 * S, 0.007 * S, 2, roleProfile.smoothness), matMetal);
    bayRimBot.position.set(0, L.cloudCenterY - 0.255 * S, frontFaceZ + 0.018 * S);
    animGroup.add(bayRimTop, bayRimBot);

    const frontGlass = makeMesh('cloud_front_lens', makeRoundedBox(0.40 * S, 0.36 * S, 0.014 * S, 0.010 * S, 2, 2.6), matGlass, false);
    frontGlass.position.set(0, L.cloudCenterY - 0.04 * S, frontFaceZ + 0.012 * S);
    animGroup.add(frontGlass);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cloudCenterY - 0.01 * S, frontFaceZ + 0.036 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.026 * S, bobHz: 0.95 }
    }));

    const arrowPoints = [
        [-0.052 * S, -0.135 * S],
        [0.052 * S, -0.135 * S],
        [0.052 * S, 0.015 * S],
        [0.140 * S, 0.015 * S],
        [0.0, 0.160 * S],
        [-0.140 * S, 0.015 * S],
        [-0.052 * S, 0.015 * S]
    ];
    const arrowFrame = markNamedPart(makeMesh(
        'upload_arrow_housing',
        makeBeveledExtrude(arrowPoints, 0.046 * S, 0.011 * S, { bevelSegments: 2, cornerRadius: 0.010 * S }),
        matMetal
    ));
    corePivot.add(arrowFrame);

    const arrowCorePoints = [
        [-0.032 * S, -0.105 * S],
        [0.032 * S, -0.105 * S],
        [0.032 * S, 0.025 * S],
        [0.095 * S, 0.025 * S],
        [0.0, 0.125 * S],
        [-0.095 * S, 0.025 * S],
        [-0.032 * S, 0.025 * S]
    ];
    const arrowCore = markNamedPart(makeMesh(
        'upload_arrow_glow_core',
        makeBeveledExtrude(arrowCorePoints, 0.028 * S, 0.007 * S, { bevelSegments: 2, cornerRadius: 0.007 * S }),
        matGlow, false
    ));
    arrowCore.position.set(0, 0, 0.022 * S);
    corePivot.add(arrowCore);

    const trayBar = markNamedPart(makeMesh('upload_tray_bar', makeRoundedBox(0.28 * S, 0.034 * S, 0.034 * S, 0.009 * S, 2, roleProfile.smoothness), matMetal));
    trayBar.position.set(0, L.cloudCenterY - 0.195 * S, frontFaceZ + 0.026 * S);
    animGroup.add(trayBar);

    const ledGeo = makeRoundedBox(0.056 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    for (const [i, lx] of [-0.08 * S, 0, 0.08 * S].entries()) {
        const led = makeMesh(`upload_status_led_${i + 1}`, ledGeo, matGlow, false);
        led.position.set(lx, L.cloudCenterY - 0.195 * S, frontFaceZ + 0.044 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    const crownCap = markNamedPart(makeMesh('cloud_crown_beacon_base', makeRoundedBox(0.16 * S, 0.045 * S, 0.11 * S, 0.014 * S, 2, roleProfile.smoothness), matMetal));
    crownCap.position.set(0.02 * S, L.cloudCenterY + 0.37 * S, 0);
    const crownRingGeo = new THREE.TorusGeometry(0.042 * S, 0.010 * S, 8, 18);
    const crownRing = makeMesh('cloud_crown_beacon_ring', crownRingGeo, matGlow, false);
    crownRing.rotation.x = Math.PI * 0.5;
    crownRing.position.set(0.02 * S, L.cloudCenterY + 0.396 * S, 0);
    animGroup.add(crownCap, crownRing);
    crownRingGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const clasp = makeMesh(`cloud_side_clasp_${tag}`, makeRoundedBox(0.048 * S, 0.14 * S, L.cloudD * 0.56, 0.012 * S, 2, roleProfile.smoothness), matMetal);
        clasp.position.set(sx * 0.525 * S, L.cloudCenterY - 0.08 * S, 0);
        animGroup.add(clasp);

        for (const sy of [-1, 1]) {
            const stud = makeMesh(`cloud_side_stud_${tag}_${sy > 0 ? 't' : 'b'}`, studGeo, matShell);
            stud.position.set(sx * 0.55 * S, L.cloudCenterY - 0.08 * S + sy * 0.042 * S, 0);
            animGroup.add(stud);
        }
    }

    const rearBay = markNamedPart(makeMesh(
        'cloud_rear_service_bay',
        makeRecessedPanel(0.50 * S, 0.34 * S, 0.048 * S, 0.032 * S, 0.030 * S, 0.008 * S),
        matPlinth
    ));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.cloudCenterY - 0.03 * S, rearFaceZ + 0.006 * S);
    animGroup.add(rearBay);

    const finGeo = makeRoundedBox(0.34 * S, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`cloud_rear_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, L.cloudCenterY + 0.045 * S - i * 0.038 * S, rearFaceZ - 0.014 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearSpecHousing = makeMesh('cloud_rear_spec_bezel', makeRoundedBox(0.28 * S, 0.075 * S, 0.026 * S, 0.008 * S, 2, 2.6), matMetal);
    rearSpecHousing.position.set(0, L.cloudCenterY - 0.145 * S, rearFaceZ - 0.016 * S);
    animGroup.add(rearSpecHousing);

    const matRearSpec = makeCanvasDecal('mat_cloud_rear_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('CLOUD-IO // V1.0', 28, h * 0.63, w - 56);
    }, {
        width: 512, height: 140,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    mountSurfaceDecal('cloud_rear_spec_face', rearSpecHousing, matRearSpec, [0.24 * S, 0.054 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`cloud_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            bolt.position.set(sx * 0.22 * S, L.cloudCenterY - 0.03 * S + sy * 0.14 * S, rearFaceZ - 0.016 * S);
            animGroup.add(bolt);
        }
    }
    studGeo.dispose();

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'cloud_dock_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * L.plinthW * 0.40, 0.013 * S, sz * L.plinthD * 0.36);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const dockCollar = markNamedPart(makeMesh(
            'dock_top_collar',
            makeRoundedBox(L.plinthW * 0.78, 0.028 * S, L.plinthD * 0.72, 0.012 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        dockCollar.position.set(0, L.plinthH + 0.010 * S, 0);
        animGroup.add(dockCollar);

        const pillarGeo = makeRoundedBox(0.085 * S, L.pillarH, 0.095 * S, 0.018 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            const pillar = makeMesh(`dock_support_pillar_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matMetal);
            pillar.position.set(sx * 0.21 * S, L.plinthH + L.pillarH * 0.5 - 0.010 * S, 0);
            animGroup.add(pillar);
        }
        pillarGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'dock_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.044 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_upload_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F141E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('UPLOAD 98%', 34, 68, w - 68);
            ctx2d.fillStyle = '#253142';
            ctx2d.fillRect(34, 96, w - 68, 28);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(34, 96, (w - 68) * 0.86, 28);
        }, {
            width: 512, height: 156,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('dock_plaque_face', plaqueHousing, matPlaque, [0.30 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearPort = makeMesh(
            'dock_rear_port',
            makeRecessedPanel(0.24 * S, 0.068 * S, 0.036 * S, 0.016 * S, 0.020 * S, 0.005 * S),
            matMetal
        );
        rearPort.rotation.y = Math.PI;
        rearPort.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(rearPort);
    }

    if (hasOrbitNodes) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cloudCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const ringTilter = new THREE.Group();
        ringTilter.name = 'orbit_ring_tilt';
        ringTilter.rotation.set(0.36, 0, -0.20);
        ringPivot.add(ringTilter);

        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.016 * S, 8, 32);
        const ringMesh = makeMesh('cloud_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.x = Math.PI * 0.5;
        ringMesh.userData.allowFloat = true;
        ringTilter.add(ringMesh);
        ringGeo.dispose();

        const packetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rDataCore, 0)));
        const collarGeo = new THREE.TorusGeometry(L.rDataCore * 0.92, 0.009 * S, 6, 14);
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + 0.35;
            const px = Math.cos(ang) * L.rOrbit;
            const pz = Math.sin(ang) * L.rOrbit;

            const packet = makeMesh(`orbit_data_packet_${i + 1}`, packetGeo, matGlow, false);
            packet.position.set(px, 0, pz);
            packet.userData.allowFloat = true;
            ringTilter.add(packet);

            const pCollar = makeMesh(`orbit_packet_collar_${i + 1}`, collarGeo, matMetal);
            pCollar.position.set(px, 0, pz);
            pCollar.rotation.set(Math.PI * 0.5, 0, ang);
            pCollar.userData.allowFloat = true;
            ringTilter.add(pCollar);
        }
        packetGeo.dispose();
        collarGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.cloudCenterY + L.cloudH * 0.5 + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_cloud_upload_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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