// Asset: ui_cloud_arrow_down_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Shading: hybrid
// 3-layer sculpted cloud body + articulated downward arrow core + download receiver tray + optional pedestal & data orbit.

export const meta = {
    id: 'ui_cloud_arrow_down_icon',
    name: 'Cloud Arrow Down Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'download_signifier'],
    sceneTags: ['ui', 'icon', 'cloud', 'download', 'arrow', 'saas', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_sky', options: ['saas_sky', 'mint_cloud', 'obsidian_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SaaS Sky Download', values: { colorway: 'saas_sky', accentColor: '', extrudeDepth: 0.22, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floating Minimal Icon', values: { colorway: 'mint_cloud', accentColor: '', extrudeDepth: 0.16, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Showcase', values: { colorway: 'obsidian_pro', accentColor: '', extrudeDepth: 0.30, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Sync Telemetry', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', extrudeDepth: 0.24, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Mint Desktop', values: { colorway: 'mint_cloud', accentColor: '#3FB950', extrudeDepth: 0.20, hasPedestal: true, hasOrbitRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ui_cloud_upload_icon', 'ui_folder_sync_icon', 'ui_shield_check_icon', 'ui_analytics_bar_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_sky', 'mint_cloud', 'obsidian_pro'], 'saas_sky');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.30, 0.22);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        saas_sky: { cloud: '#EEF4FA', arrow: '#2F6FD6', metal: '#B8C4D0', plinth: '#252A34', glass: '#8FD3F4', glow: '#00E5FF' },
        mint_cloud: { cloud: '#ECF8F4', arrow: '#2EA06B', metal: '#C2D2CE', plinth: '#222E32', glass: '#9CE8D2', glow: '#3FB950' },
        obsidian_pro: { cloud: '#3E4652', arrow: '#D4A24C', metal: '#8E98A6', plinth: '#1C2028', glass: '#7CC6E4', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_sky;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = 0.15 * S;
    const riserH = 0.12 * S;
    const trayH = 0.085 * S;
    const baseY = hasPedestal ? (plinthH + riserH) : (-0.36 * S);
    const trayY = baseY + trayH * 0.5;
    const cloudCenterY = trayY + 0.42 * S;
    const cloudD = extrudeDepth * S;

    const L = strictLayout({
        S,
        plinthW: 0.84 * S,
        plinthH,
        plinthD: 0.54 * S,
        riserH,
        trayW: 0.66 * S,
        trayH,
        trayD: Math.max(0.18 * S, cloudD * 0.84),
        trayY,
        cloudW: 0.86 * S,
        cloudBaseH: 0.28 * S,
        cloudD,
        cloudCenterY,
        cloudTopY: cloudCenterY + 0.34 * S,
        arrowD: Math.max(0.085 * S, cloudD * 0.42),
        arrowCenterY: cloudCenterY - 0.11 * S,
        rOrbit: 0.58 * S,
        rStud: 0.016 * S,
        rNode: 0.026 * S,
        rBead: 0.028 * S
    });

    const matCloud = makeMat('mat_cloud_body', 'primary_surface', {
        color: pal.cloud, roughness: 0.30, metalness: 0.06, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.14
    });
    const matArrow = makeMat('mat_arrow_accent', 'cloth_accent', {
        color: pal.arrow, roughness: 0.24, metalness: 0.52, hdrMetalness: 0.86, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_ui_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_ui_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_ui_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ui_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matTrayDecal = makeCanvasDecal('mat_tray_status_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('DOWNLOADING', 28, h * 0.48, w * 0.56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 32px monospace';
        ctx2d.fillText('128 MB/s', w * 0.62, h * 0.48, w * 0.34);
        ctx2d.fillStyle = '#2A3444';
        ctx2d.fillRect(28, h * 0.68, w - 56, 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, h * 0.68, (w - 56) * 0.72, 20);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_sky;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cloud_body) matByName.mat_cloud_body.color.set(p.cloud);
        if (matByName.mat_arrow_accent) matByName.mat_arrow_accent.color.set(p.arrow);
        if (matByName.mat_ui_metal) matByName.mat_ui_metal.color.set(p.metal);
        if (matByName.mat_ui_plinth) matByName.mat_ui_plinth.color.set(p.plinth);
        if (matByName.mat_ui_glass) matByName.mat_ui_glass.color.set(p.glass);
        if (matByName.mat_ui_glow) {
            matByName.mat_ui_glow.color.set(g);
            setDayEmissive(matByName.mat_ui_glow, g, 0.35);
            setNightEmissive(matByName.mat_ui_glow, g, 1.50);
        }
        if (matByName.mat_tray_status_decal) {
            setDayEmissive(matByName.mat_tray_status_decal, g, 0.28);
            setNightEmissive(matByName.mat_tray_status_decal, g, 1.25);
        }
        if (matByName.mat_ui_plaque_decal) {
            setDayEmissive(matByName.mat_ui_plaque_decal, g, 0.30);
            setNightEmissive(matByName.mat_ui_plaque_decal, g, 1.30);
        }
    });

    // ---- 1. Sculpted 3-Layer Cloud Body ----
    const cloudBase = markNamedPart(makeMesh(
        'cloud_base_pill',
        makeRoundedBox(L.cloudW, L.cloudBaseH, L.cloudD, 0.095 * S, 3, roleProfile.smoothness),
        matCloud
    ));
    cloudBase.position.set(0, L.cloudCenterY - 0.05 * S, 0);
    animGroup.add(cloudBase);

    const lobeCenter = markNamedPart(makeMesh(
        'cloud_lobe_center',
        makeSmoothBlob(0.245 * S, { wSeg: 18, hSeg: 14, amp: 0.012, freq: 2.2, scaleX: 1.08, scaleY: 1.02, scaleZ: (L.cloudD * 0.54) / (0.245 * S), seed: 11 }),
        matCloud
    ));
    lobeCenter.position.set(0.03 * S, L.cloudCenterY + 0.11 * S, 0.008 * S);

    const lobeLeft = markNamedPart(makeMesh(
        'cloud_lobe_left',
        makeSmoothBlob(0.20 * S, { wSeg: 16, hSeg: 12, amp: 0.010, freq: 2.0, scaleX: 1.04, scaleY: 0.98, scaleZ: (L.cloudD * 0.50) / (0.20 * S), seed: 23 }),
        matCloud
    ));
    lobeLeft.position.set(-0.24 * S, L.cloudCenterY + 0.02 * S, -0.006 * S);

    const lobeRight = markNamedPart(makeMesh(
        'cloud_lobe_right',
        makeSmoothBlob(0.185 * S, { wSeg: 16, hSeg: 12, amp: 0.010, freq: 2.1, scaleX: 1.06, scaleY: 0.96, scaleZ: (L.cloudD * 0.49) / (0.185 * S), seed: 37 }),
        matCloud
    ));
    lobeRight.position.set(0.26 * S, L.cloudCenterY + 0.005 * S, -0.008 * S);

    const lobeAccent = makeMesh(
        'cloud_lobe_upper_left',
        makeSmoothBlob(0.14 * S, { wSeg: 14, hSeg: 10, amp: 0.010, freq: 2.4, scaleX: 1.05, scaleY: 0.96, scaleZ: (L.cloudD * 0.44) / (0.14 * S), seed: 51 }),
        matCloud
    );
    lobeAccent.position.set(-0.14 * S, L.cloudCenterY + 0.13 * S, 0.004 * S);
    animGroup.add(lobeCenter, lobeLeft, lobeRight, lobeAccent);

    // Front recessed optical bay + frosted glass lens (3-layer sandwich)
    const frontRecess = markNamedPart(makeMesh(
        'cloud_front_recess',
        makeRecessedPanel(0.46 * S, 0.24 * S, 0.044 * S, 0.032 * S, 0.026 * S, 0.008 * S),
        matPlinth
    ));
    frontRecess.position.set(0, L.cloudCenterY - 0.02 * S, L.cloudD * 0.5 - 0.012 * S);

    const frontGlass = makeMesh(
        'cloud_front_glass',
        makeRoundedBox(0.39 * S, 0.175 * S, 0.014 * S, 0.006 * S, 2, 2.5),
        matGlass,
        false
    );
    frontGlass.position.set(0, L.cloudCenterY - 0.02 * S, L.cloudD * 0.5 + 0.002 * S);
    animGroup.add(frontRecess, frontGlass);

    // Rear thermal vent bay + louvers + rivets + sync port (BACK 3/4 polish)
    const rearVent = markNamedPart(makeMesh(
        'cloud_rear_vent',
        makeRecessedPanel(0.50 * S, 0.22 * S, 0.042 * S, 0.030 * S, 0.024 * S, 0.007 * S),
        matPlinth
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.cloudCenterY - 0.03 * S, -L.cloudD * 0.5 + 0.010 * S);
    animGroup.add(rearVent);

    const louverGeo = makeRoundedBox(0.38 * S, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`cloud_rear_louver_${i}`, louverGeo, matMetal);
        louver.position.set(0, L.cloudCenterY - 0.075 * S + i * 0.045 * S, -L.cloudD * 0.5 - 0.002 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    const studCoords = [[-0.29, 0.06], [0.29, 0.06], [-0.29, -0.11], [0.29, -0.11]];
    for (let i = 0; i < studCoords.length; i++) {
        const [sx, sy] = studCoords[i];
        const stud = makeMesh(`cloud_rear_stud_${i}`, studGeo, matMetal);
        stud.position.set(sx * S, L.cloudCenterY + sy * S, -L.cloudD * 0.5 - 0.002 * S);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const rearPortCollar = makeMesh('cloud_rear_port_collar', makeRoundedBox(0.095 * S, 0.042 * S, 0.022 * S, 0.009 * S, 2, 2.4), matMetal);
    rearPortCollar.position.set(0, L.cloudCenterY + 0.14 * S, -L.cloudD * 0.5 + 0.004 * S);
    const rearLedDot = makeMesh('cloud_rear_led_dot', makeRoundedBox(0.046 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.4), matGlow, false);
    rearLedDot.position.set(0, L.cloudCenterY + 0.14 * S, -L.cloudD * 0.5 - 0.006 * S);
    animGroup.add(rearPortCollar, rearLedDot);

    // Top-down sync nodes embedded cleanly into crown lobes
    const nodeGeo = new THREE.SphereGeometry(L.rNode, 10, 8);
    for (const [tag, nx, ny] of [['l', -0.13, 0.24], ['r', 0.18, 0.22]]) {
        const node = makeMesh(`cloud_sync_node_${tag}`, nodeGeo, matMetal);
        node.position.set(nx * S, L.cloudCenterY + ny * S, 0.004 * S);
        animGroup.add(node);
    }
    nodeGeo.dispose();

    // ---- 2. Articulated Downward Arrow Core (`core_pivot`) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.arrowCenterY, L.cloudD * 0.5 + 0.042 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.020 * S, bobHz: 1.0 }
    }));

    const wShaft = 0.084 * S;
    const wHead = 0.215 * S;
    const yTop = 0.22 * S;
    const yShoulder = -0.01 * S;
    const yTip = -0.23 * S;
    const arrowPts = [
        [-wShaft, yTop],
        [-wShaft, yShoulder],
        [-wHead, yShoulder],
        [0, yTip],
        [wHead, yShoulder],
        [wShaft, yShoulder],
        [wShaft, yTop]
    ];
    const arrowGeo = makeBeveledExtrude(arrowPts, L.arrowD, 0.016 * S, {
        axis: 'z', cornerRadius: 0.015 * S, cornerSegments: 3, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.12
    });
    const arrowMesh = markNamedPart(makeMesh('arrow_beveled_glyph', arrowGeo, matArrow));
    corePivot.add(arrowMesh);

    const arrowMountBoss = makeMesh('arrow_mount_boss', makeRoundedBox(0.11 * S, 0.14 * S, 0.075 * S, 0.016 * S, 2, 2.4), matMetal);
    arrowMountBoss.position.set(0, 0.07 * S, -L.arrowD * 0.5 - 0.026 * S);
    corePivot.add(arrowMountBoss);

    const arrowCoreBar = makeMesh('arrow_emissive_core', makeRoundedBox(0.052 * S, 0.19 * S, 0.022 * S, 0.008 * S, 2, 2.5), matGlow, false);
    arrowCoreBar.position.set(0, 0.075 * S, L.arrowD * 0.5 + 0.008 * S);
    const arrowTipGlow = makeMesh('arrow_chevron_glow', makeRoundedBox(0.088 * S, 0.036 * S, 0.020 * S, 0.008 * S, 2, 2.5), matGlow, false);
    arrowTipGlow.position.set(0, -0.095 * S, L.arrowD * 0.5 + 0.008 * S);
    const arrowTopCap = makeMesh('arrow_top_cap', makeRoundedBox(0.145 * S, 0.032 * S, L.arrowD * 0.90, 0.009 * S, 2, 2.5), matMetal);
    arrowTopCap.position.set(0, yTop + 0.008 * S, 0);
    corePivot.add(arrowCoreBar, arrowTipGlow, arrowTopCap);

    const railGeo = makeRoundedBox(0.022 * S, 0.17 * S, 0.036 * S, 0.006 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`arrow_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal);
        rail.position.set(sx * (wShaft + 0.010 * S), 0.105 * S, 0);
        corePivot.add(rail);
    }
    railGeo.dispose();

    // ---- 3. Download Receiver Tray & Progress Bar ----
    const trayBase = markNamedPart(makeMesh(
        'download_tray_base',
        makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.022 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    trayBase.position.set(0, L.trayY, 0);
    animGroup.add(trayBase);

    const armGeo = makeRoundedBox(0.072 * S, 0.155 * S, L.trayD * 0.92, 0.018 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const arm = makeMesh(`download_tray_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matMetal);
        arm.position.set(sx * (L.trayW * 0.5 - 0.032 * S), L.trayY + 0.088 * S, 0);
        animGroup.add(arm);

        makeStrutBetween(
            `tray_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.trayW * 0.5 - 0.032 * S), L.trayY + 0.14 * S, -0.018 * S],
            [sx * (L.cloudW * 0.34), L.cloudCenterY - 0.14 * S, -0.018 * S],
            [0.022 * S, 0.020 * S],
            matMetal,
            { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
        );
    }
    armGeo.dispose();

    const segGeo = makeRoundedBox(0.11 * S, 0.018 * S, 0.036 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const seg = makeMesh(`progress_seg_${i}`, segGeo, matGlow, false);
        seg.position.set((-0.14 + i * 0.14) * S, L.trayY + L.trayH * 0.5 + 0.004 * S, 0.016 * S);
        animGroup.add(seg);
    }
    segGeo.dispose();

    mountSurfaceDecal('tray_status_decal', trayBase, matTrayDecal, [0.46 * S, 0.056 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 4. Optional Showcase Pedestal & Telemetry Plaque ----
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const collarGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `plinth_riser_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.21 * S, L.plinthH - 0.01 * S, 0],
                [sx * 0.19 * S, L.trayY - L.trayH * 0.5 + 0.01 * S, 0],
                [0.036 * S, 0.030 * S],
                matMetal,
                { embed: 0.022 * S, radialSeg: 12, parent: animGroup }
            );
            const collar = makeMesh(`plinth_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matCloud);
            collar.position.set(sx * 0.21 * S, L.plinthH + 0.010 * S, 0);
            animGroup.add(collar);
        }
        collarGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_ui_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('CLOUD SYNC', 36, h * 0.48, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('DIRECT DOWNLOAD v2.4', 36, h * 0.78, w - 72);
        }, {
            width: 512, height: 160, transparent: false, roughness: 0.18,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.30 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // ---- 5. Optional Data Orbit Ring (`ring_1_pivot`) ----
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cloudCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 10, 32);
        const ringMesh = makeMesh('showcase_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.set(0.48, 0, -0.22);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(L.rBead, 10, 8);
        for (const [idx, ang] of [0, Math.PI].entries()) {
            const bead = makeMesh(`orbit_packet_${idx}`, beadGeo, matGlow, false);
            bead.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0);
            bead.userData.allowFloat = true;
            ringMesh.add(bead);
        }
        beadGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.cloudTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_cloud_icon_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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