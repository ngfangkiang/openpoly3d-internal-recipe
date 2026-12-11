// Asset: cloud_arrow_up_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Style: vinyl_chibi / apple_minimal_saas

export const meta = {
    id: 'cloud_arrow_up_icon',
    name: 'Cloud Arrow Up Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'cloud', 'upload', 'arrow', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_sky', options: ['saas_sky', 'emerald_sync', 'obsidian_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        orbitNodes: { type: 'number', group: 'structure', default: 3, min: 0, max: 4, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'SaaS Sky Upload',
            values: { colorway: 'saas_sky', accentColor: '', extrudeDepth: 0.22, orbitNodes: 3, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Minimal Icon',
            values: { colorway: 'emerald_sync', accentColor: '', extrudeDepth: 0.16, orbitNodes: 0, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Obsidian Pro Showcase',
            values: { colorway: 'obsidian_pro', accentColor: '#FF9E2C', extrudeDepth: 0.30, orbitNodes: 4, hasPedestal: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Uplink Telemetry',
            values: { colorway: 'saas_sky', accentColor: '#00E5FF', extrudeDepth: 0.24, orbitNodes: 3, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Floating Emerald Sync',
            values: { colorway: 'emerald_sync', accentColor: '#00E5FF', extrudeDepth: 0.20, orbitNodes: 2, hasPedestal: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cloud_download_icon', 'server_rack_icon', 'shield_lock_icon', 'sync_refresh_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_sky', 'emerald_sync', 'obsidian_pro'], 'saas_sky');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.30, 0.22);
    const orbitNodes = clampInt(options.orbitNodes, 0, 4, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, orbitNodes, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        saas_sky: { cloud: '#EEF5FB', arrow: '#2F6FD6', metal: '#B8C4D0', plinth: '#252B36', glass: '#8FD3F4', glow: '#00E5FF' },
        emerald_sync: { cloud: '#EAF6F0', arrow: '#2E8B57', metal: '#C2CDD6', plinth: '#222D2B', glass: '#9CE8CE', glow: '#3FB950' },
        obsidian_pro: { cloud: '#3A414A', arrow: '#D4A24C', metal: '#8E99A6', plinth: '#1E2229', glass: '#8FD3F4', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_sky;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.76 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        stemH: 0.18 * S,
        cloudW: 0.96 * S,
        cloudH: 0.62 * S,
        cloudD: extrudeDepth * S,
        cloudBevel: 0.028 * S,
        cloudY: hasPedestal ? (0.15 + 0.16 + 0.31) * S : 0.0,
        recessW: 0.38 * S,
        recessH: 0.35 * S,
        recessD: 0.048 * S,
        arrowShaftW: 0.105 * S,
        arrowShaftH: 0.175 * S,
        arrowD: 0.056 * S,
        rOrbit: 0.58 * S
    });

    const cloudFrontZ = L.cloudD * 0.5 + L.cloudBevel;
    const cloudRearZ = -(L.cloudD * 0.5 + L.cloudBevel);

    const matCloud = makeMat('mat_cloud_body', 'primary_surface', {
        color: pal.cloud, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.58, hdrClearcoatRoughness: 0.18
    });
    const matArrow = makeMat('mat_arrow_primary', 'metal_hardware', {
        color: pal.arrow, roughness: 0.22, metalness: 0.54, hdrMetalness: 0.88
    });
    const matMetal = makeMat('mat_ui_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_ui_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_ui_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ui_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_sky;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cloud_body) matByName.mat_cloud_body.color.set(p.cloud);
        if (matByName.mat_arrow_primary) matByName.mat_arrow_primary.color.set(p.arrow);
        if (matByName.mat_ui_metal) matByName.mat_ui_metal.color.set(p.metal);
        if (matByName.mat_ui_plinth) matByName.mat_ui_plinth.color.set(p.plinth);
        if (matByName.mat_ui_glass) matByName.mat_ui_glass.color.set(p.glass);
        if (matByName.mat_ui_glow) {
            matByName.mat_ui_glow.color.set(g);
            setDayEmissive(matByName.mat_ui_glow, g, 0.35);
            setNightEmissive(matByName.mat_ui_glow, g, 1.55);
        }
        if (matByName.mat_ui_plaque_decal) {
            setDayEmissive(matByName.mat_ui_plaque_decal, g, 0.28);
            setNightEmissive(matByName.mat_ui_plaque_decal, g, 1.30);
        }
    });

    // ---- Pedestal & Telemetry Plaque (Optional) ----
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthTrim = makeMesh(
            'showcase_plinth_trim',
            makeRoundedBox(L.plinthW * 0.92, 0.024 * S, L.plinthD * 0.90, 0.010 * S, 2, roleProfile.smoothness),
            matMetal
        );
        plinthTrim.position.set(0, L.plinthH + 0.008 * S, 0);
        animGroup.add(plinthTrim);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_ui_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#111722';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('CLOUD UPLINK', 34, 68, w - 120);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(34, 96, 260, 20);
            ctx2d.fillStyle = '#334155';
            ctx2d.fillRect(306, 96, 110, 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(w - 48, h * 0.5, 18, 0, Math.PI * 2);
            ctx2d.fill();
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stem = markNamedPart(makeMesh(
            'showcase_stem',
            makeRoundedBox(0.13 * S, L.stemH + 0.05 * S, 0.13 * S, 0.026 * S, 2, 2.5),
            matMetal
        ));
        stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
        const collarGeo = makeRoundedBox(0.21 * S, 0.032 * S, 0.21 * S, 0.012 * S, 2, roleProfile.smoothness);
        const collarBot = makeMesh('showcase_stem_collar_bot', collarGeo, matCloud);
        collarBot.position.set(0, L.plinthH + 0.022 * S, 0);
        const collarTop = makeMesh('showcase_stem_collar_top', collarGeo, matCloud);
        collarTop.position.set(0, L.cloudY - L.cloudH * 0.38, 0);
        animGroup.add(stem, collarBot, collarTop);
        collarGeo.dispose();
    }

    // ---- Primary Cloud Silhouette & Puffy Vinyl Lobes ----
    const cloudPts = [
        [-0.35 * S, -0.24 * S],
        [0.35 * S, -0.24 * S],
        [0.45 * S, -0.17 * S],
        [0.48 * S, -0.04 * S],
        [0.42 * S, 0.09 * S],
        [0.29 * S, 0.15 * S],
        [0.20 * S, 0.14 * S],
        [0.14 * S, 0.28 * S],
        [-0.03 * S, 0.34 * S],
        [-0.20 * S, 0.27 * S],
        [-0.27 * S, 0.14 * S],
        [-0.41 * S, 0.11 * S],
        [-0.48 * S, -0.02 * S],
        [-0.44 * S, -0.16 * S]
    ];
    const cloudGeo = makeBeveledExtrude(cloudPts, L.cloudD, L.cloudBevel, {
        cornerRadius: 0.042 * S, cornerSegments: 4, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.06
    });
    const cloudBody = markNamedPart(makeMesh('cloud_body_main', cloudGeo, matCloud));
    cloudBody.position.set(0, L.cloudY, 0);
    animGroup.add(cloudBody);

    const lobeDepthHalf = L.cloudD * 0.5 + L.cloudBevel * 0.72;
    const rLobeCenter = 0.195 * S;
    const lobeCenter = makeMesh('cloud_lobe_center', makeSmoothBlob(rLobeCenter, {
        wSeg: 14, hSeg: 10, amp: 0.018, freq: 2.2, scaleX: 1.08, scaleY: 0.94, scaleZ: lobeDepthHalf / rLobeCenter, seed: 11
    }), matCloud);
    lobeCenter.position.set(-0.03 * S, L.cloudY + 0.145 * S, 0);

    const rLobeLeft = 0.155 * S;
    const lobeLeft = makeMesh('cloud_lobe_left', makeSmoothBlob(rLobeLeft, {
        wSeg: 12, hSeg: 10, amp: 0.018, freq: 2.4, scaleX: 1.05, scaleY: 0.96, scaleZ: (lobeDepthHalf * 0.92) / rLobeLeft, seed: 23
    }), matCloud);
    lobeLeft.position.set(-0.29 * S, L.cloudY - 0.03 * S, 0);

    const rLobeRight = 0.165 * S;
    const lobeRight = makeMesh('cloud_lobe_right', makeSmoothBlob(rLobeRight, {
        wSeg: 12, hSeg: 10, amp: 0.018, freq: 2.4, scaleX: 1.06, scaleY: 0.95, scaleZ: (lobeDepthHalf * 0.94) / rLobeRight, seed: 37
    }), matCloud);
    lobeRight.position.set(0.29 * S, L.cloudY - 0.02 * S, 0);
    animGroup.add(lobeCenter, lobeLeft, lobeRight);

    // ---- Secondary Front Recess Bay, Dock & Side Hardware ----
    const frontRecess = markNamedPart(makeMesh(
        'cloud_front_recess',
        makeRecessedPanel(L.recessW, L.recessH, L.recessD, 0.032 * S, 0.022 * S, 0.008 * S),
        matPlinth
    ));
    frontRecess.position.set(0, L.cloudY - 0.03 * S, cloudFrontZ + 0.010 * S);
    animGroup.add(frontRecess);

    const uploadDock = markNamedPart(makeMesh(
        'cloud_upload_dock',
        makeRoundedBox(L.recessW * 0.72, 0.044 * S, 0.042 * S, 0.010 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    uploadDock.position.set(0, L.cloudY - L.recessH * 0.5 - 0.008 * S, cloudFrontZ + 0.024 * S);
    animGroup.add(uploadDock);

    const rLed = 0.014 * S;
    const ledGeo = new THREE.SphereGeometry(rLed, 8, 6);
    for (let i = 0; i < 3; i++) {
        const led = makeMesh(`upload_led_${i + 1}`, ledGeo, matGlow, false);
        led.position.set((i - 1) * 0.056 * S, L.cloudY - L.recessH * 0.5 - 0.008 * S, cloudFrontZ + 0.044 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    const sideTrimGeo = makeRoundedBox(0.034 * S, 0.14 * S, L.cloudD * 0.54, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const sideTrim = makeMesh(`cloud_side_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matMetal);
        sideTrim.position.set(sx * (L.cloudW * 0.485), L.cloudY - 0.04 * S, 0);
        animGroup.add(sideTrim);
    }
    sideTrimGeo.dispose();

    // ---- Back-3/4 Industrial Service Bay, Louvres, Fasteners & Spec Decal ----
    const rearVent = markNamedPart(makeMesh(
        'cloud_rear_vent_bay',
        makeRecessedPanel(L.cloudW * 0.50, L.cloudH * 0.44, 0.044 * S, 0.028 * S, 0.020 * S, 0.007 * S),
        matPlinth
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.cloudY - 0.02 * S, cloudRearZ - 0.010 * S);
    animGroup.add(rearVent);

    const louvreGeo = makeRoundedBox(L.cloudW * 0.36, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const louvre = makeMesh(`cloud_rear_louvre_${i + 1}`, louvreGeo, matMetal);
        louvre.position.set(0, L.cloudY + (0.045 - i * 0.042) * S, cloudRearZ - 0.018 * S);
        animGroup.add(louvre);
    }
    louvreGeo.dispose();

    const rearPlate = makeMesh(
        'cloud_rear_spec_plate',
        makeRoundedBox(0.20 * S, 0.072 * S, 0.020 * S, 0.006 * S, 2, 2.4),
        matMetal
    );
    rearPlate.position.set(0, L.cloudY - 0.115 * S, cloudRearZ - 0.022 * S);
    animGroup.add(rearPlate);

    const matRearBadge = makeCanvasDecal('mat_cloud_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#94A3B8';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('NODE // UP-01', 24, 58, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(24, 76, w - 48, 14);
    }, { width: 256, height: 112, roughness: 0.32, metalness: 0.12 });
    mountSurfaceDecal('cloud_rear_spec_decal', rearPlate, matRearBadge, [0.175 * S, 0.056 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rBolt = 0.015 * S;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.018 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`cloud_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.cloudW * 0.21), L.cloudY - 0.02 * S + sy * (L.cloudH * 0.17), cloudRearZ - 0.026 * S);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- Hero Upload Arrow Assembly (core_pivot with Vertical Upload Bob) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cloudY - 0.01 * S, cloudFrontZ + 0.044 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.9 }
    }));

    const arrowShaft = markNamedPart(makeMesh(
        'arrow_shaft_body',
        makeRoundedBox(L.arrowShaftW, L.arrowShaftH, L.arrowD, 0.016 * S, 3, roleProfile.smoothness),
        matArrow
    ));
    arrowShaft.position.set(0, -0.055 * S, 0);

    const arrowBridge = makeMesh(
        'arrow_recess_bridge',
        makeRoundedBox(L.arrowShaftW * 0.62, L.arrowShaftH * 0.72, 0.044 * S, 0.008 * S, 2, 2.4),
        matMetal
    );
    arrowBridge.position.set(0, -0.055 * S, -0.036 * S);

    const arrowHeadPts = [
        [-0.145 * S, -0.02 * S],
        [0.145 * S, -0.02 * S],
        [0.0 * S, 0.155 * S]
    ];
    const arrowHeadGeo = makeBeveledExtrude(arrowHeadPts, L.arrowD * 0.88, 0.016 * S, {
        cornerRadius: 0.024 * S, cornerSegments: 3, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.08
    });
    const arrowHead = markNamedPart(makeMesh('arrow_head_main', arrowHeadGeo, matArrow));
    arrowHead.position.set(0, 0.038 * S, 0);

    const arrowCollar = makeMesh(
        'arrow_collar_ring',
        makeRoundedBox(L.arrowShaftW * 1.24, 0.028 * S, L.arrowD * 1.12, 0.008 * S, 2, roleProfile.smoothness),
        matMetal
    );
    arrowCollar.position.set(0, 0.020 * S, 0);

    const arrowCoreStrip = markNamedPart(makeMesh(
        'arrow_core_strip',
        makeRoundedBox(L.arrowShaftW * 0.38, L.arrowShaftH * 0.76, 0.018 * S, 0.005 * S, 2, 2.4),
        matGlow,
        false
    ));
    arrowCoreStrip.position.set(0, -0.055 * S, L.arrowD * 0.5 + 0.002 * S);

    const innerChevronPts = [
        [-0.072 * S, -0.008 * S],
        [0.072 * S, -0.008 * S],
        [0.0 * S, 0.080 * S]
    ];
    const arrowChevronGlow = makeMesh(
        'arrow_chevron_glow',
        makeBeveledExtrude(innerChevronPts, 0.014 * S, 0.005 * S, { cornerRadius: 0.010 * S, bevelSegments: 2 }),
        matGlow,
        false
    );
    arrowChevronGlow.position.set(0, 0.054 * S, L.arrowD * 0.5 + 0.008 * S);

    const arrowGlassCap = makeMesh(
        'arrow_glass_cap',
        makeRoundedBox(L.recessW * 0.78, L.recessH * 0.78, 0.012 * S, 0.016 * S, 2, 2.6),
        matGlass,
        false
    );
    arrowGlassCap.position.set(0, -0.02 * S, -0.016 * S);

    corePivot.add(arrowShaft, arrowBridge, arrowHead, arrowCollar, arrowCoreStrip, arrowChevronGlow, arrowGlassCap);

    // ---- Orbiting Telemetry Ring & Data Packet Nodes (Structure Knob) ----
    if (orbitNodes > 0) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cloudY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.6 }
        }));

        const ringGroup = new THREE.Group();
        ringGroup.name = 'orbit_ring_tilted_offset';
        ringGroup.rotation.set(0.42, 0, 0.22);
        ringPivot.add(ringGroup);

        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, 28);
        const ringMesh = makeMesh('showcase_orbit_ring', ringGeo, matMetal);
        ringMesh.userData.allowFloat = true;
        ringGroup.add(ringMesh);
        ringGeo.dispose();

        const packetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
        for (let i = 0; i < orbitNodes; i++) {
            const ang = (i / orbitNodes) * Math.PI * 2 + 0.35;
            const packet = makeMesh(`orbit_packet_${i + 1}`, packetGeo, matGlow, false);
            packet.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0);
            packet.userData.allowFloat = true;
            ringGroup.add(packet);
        }
        packetGeo.dispose();
    }

    // ---- Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.cloudY + L.cloudH * 0.5 + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, {
        name: 'col_cloud_icon_main', type: 'box', parentNode: animGroup, layer: 'prop'
    });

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