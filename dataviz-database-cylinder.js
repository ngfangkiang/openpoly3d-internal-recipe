// Asset: dataviz_database_cylinder | Pack: dataviz_3d | OpenPoly3D V1.0 Recipe
// Stacked 3D database cylinder showcase with telemetry plaque, rear I/O manifold, top storage dial & orbiting data ring.
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'dataviz_database_cylinder',
    name: '3D Database Cylinder',
    pack: 'dataviz_3d',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'dataviz_telemetry', 'orbital_icon'],
    sceneTags: ['database', 'cylinder', 'storage', 'dataviz', 'saas', 'telemetry', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cloud_cobalt', options: ['cloud_cobalt', 'emerald_vault', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        cylinderRadius: { type: 'number', group: 'proportion', default: 0.38, min: 0.32, max: 0.44, step: 0.03 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cloud Cobalt Stack',
            values: { colorway: 'cloud_cobalt', accentColor: '', tierCount: 3, hasOrbitRing: true, cylinderRadius: 0.38, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Dual Node',
            values: { colorway: 'emerald_vault', accentColor: '', tierCount: 2, hasOrbitRing: false, cylinderRadius: 0.32, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Enterprise 4-Tier Vault',
            values: { colorway: 'obsidian_gold', accentColor: '', tierCount: 4, hasOrbitRing: true, cylinderRadius: 0.44, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Telemetry Cluster',
            values: { colorway: 'cloud_cobalt', accentColor: '#00E5FF', tierCount: 3, hasOrbitRing: true, cylinderRadius: 0.38, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tall Emerald Archive',
            values: { colorway: 'emerald_vault', accentColor: '#3FB950', tierCount: 4, hasOrbitRing: false, cylinderRadius: 0.35, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'dataviz_bar_chart_stage',
        'dataviz_cloud_node_cluster',
        'dataviz_pie_ring_console',
        'dataviz_server_rack_mini'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cloud_cobalt', 'emerald_vault', 'obsidian_gold'], 'cloud_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierCount = clampInt(options.tierCount, 2, 4, 3);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const cylinderRadius = clamp(options.cylinderRadius, 0.32, 0.44, 0.38);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tierCount, hasOrbitRing, cylinderRadius, nightMode, scale: S });

    const PALETTES = {
        cloud_cobalt: { shell: '#DCE6F2', metal: '#2F6FD6', plinth: '#232934', darkTrim: '#343D4B', glow: '#00E5FF', glass: '#8FD3F4' },
        emerald_vault: { shell: '#E4F1EC', metal: '#3B8C5A', plinth: '#1F2A28', darkTrim: '#2E3F3C', glow: '#3FB950', glass: '#9AE6C8' },
        obsidian_gold: { shell: '#3C4350', metal: '#D4A24C', plinth: '#1E2128', darkTrim: '#2B303A', glow: '#FF9E2C', glass: '#F4D58D' }
    };
    const pal = PALETTES[colorway] || PALETTES.cloud_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rCyl = cylinderRadius * S;
    const plinthH = 0.15 * S;
    const dockH = 0.055 * S;
    const tierH = 0.19 * S;
    const gapH = 0.036 * S;
    const stackBaseY = plinthH + dockH - 0.012 * S;
    const stackTotalH = tierCount * tierH + (tierCount - 1) * gapH;
    const stackTopY = stackBaseY + stackTotalH;

    const L = strictLayout({
        S,
        tierCount,
        rCyl,
        rBus: rCyl * 0.85,
        rDock: rCyl * 1.06,
        rOrbit: rCyl + 0.145 * S,
        rDome: rCyl * 0.34,
        rLed: 0.016 * S,
        plinthW: Math.max(0.86 * S, rCyl * 2.48),
        plinthH,
        plinthD: Math.max(0.76 * S, rCyl * 2.24),
        dockH,
        tierH,
        gapH,
        stackBaseY,
        stackTotalH,
        stackTopY,
        stackMidY: stackBaseY + stackTotalH * 0.5,
        domeH: 0.16 * S
    });

    const matShell = makeMat('mat_db_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.62, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_db_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_db_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matDarkTrim = makeMat('mat_db_dark_trim', 'secondary_trim', {
        color: pal.darkTrim, roughness: 0.56, metalness: 0.24
    });
    const matGlass = makeMat('mat_db_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_db_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cloud_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_db_shell) matByName.mat_db_shell.color.set(p.shell);
        if (matByName.mat_db_metal) matByName.mat_db_metal.color.set(p.metal);
        if (matByName.mat_db_plinth) matByName.mat_db_plinth.color.set(p.plinth);
        if (matByName.mat_db_dark_trim) matByName.mat_db_dark_trim.color.set(p.darkTrim);
        if (matByName.mat_db_glass) matByName.mat_db_glass.color.set(p.glass);
        if (matByName.mat_db_glow) {
            matByName.mat_db_glow.color.set(g);
            setDayEmissive(matByName.mat_db_glow, g, 0.38);
            setNightEmissive(matByName.mat_db_glow, g, 1.45);
        }
    });

    // 1. Grounded plinth & docking collar
    const plinth = markNamedPart(makeMesh(
        'db_showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.042 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`db_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const dockProfile = [
        [0, 0],
        [L.rDock, 0],
        [L.rDock, L.dockH * 0.48],
        [L.rCyl * 0.99, L.dockH * 0.85],
        [L.rCyl * 0.94, L.dockH],
        [0, L.dockH]
    ];
    const dockCollar = markNamedPart(makeMesh('db_dock_collar', makeLatheProfile(dockProfile, lodSeg(28, 18)), matMetal));
    dockCollar.position.set(0, L.plinthH - 0.012 * S, 0);
    animGroup.add(dockCollar);

    // 2. Front telemetry plaque mounted cleanly on plinth +Z face
    const plaqueHousing = markNamedPart(makeMesh(
        'db_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.098 * S, 0.044 * S, 0.012 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_db_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(46, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`DB CLUSTER · ${tierCount}X`, 78, h * 0.37, w - 110);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('SQL // 99.99% SYNC', 78, h * 0.70, w - 210);
        const bars = [0.45, 0.78, 0.62, 0.92, 0.70];
        for (let i = 0; i < bars.length; i++) {
            const bh = bars[i] * 54;
            ctx2d.fillStyle = i === 3 ? glowHex : '#475569';
            ctx2d.fillRect(w - 118 + i * 18, h - 28 - bh, 11, bh);
        }
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('db_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Stacked database cylinder platters & glowing inter-tier bus rings
    const latheSeg = lodSeg(32, 20);
    const platterProfile = [
        [0, 0],
        [L.rCyl * 0.91, 0],
        [L.rCyl * 0.985, L.tierH * 0.14],
        [L.rCyl, L.tierH * 0.28],
        [L.rCyl * 0.965, L.tierH * 0.50],
        [L.rCyl, L.tierH * 0.72],
        [L.rCyl * 0.985, L.tierH * 0.86],
        [L.rCyl * 0.91, L.tierH],
        [0, L.tierH]
    ];
    const platterGeo = makeLatheProfile(platterProfile, latheSeg);

    const busProfile = [
        [0, 0],
        [L.rBus * 0.96, 0],
        [L.rBus, L.gapH * 0.25],
        [L.rBus, L.gapH * 0.75],
        [L.rBus * 0.96, L.gapH],
        [0, L.gapH]
    ];
    const busGeo = makeLatheProfile(busProfile, lodSeg(24, 16));
    const ledBezelGeo = makeRoundedBox(0.19 * S, 0.056 * S, 0.044 * S, 0.012 * S, 2, 2.5);
    const ledPipGeo = new THREE.SphereGeometry(L.rLed, 8, 6);

    let topPlatterMesh = null;
    for (let i = 0; i < L.tierCount; i++) {
        const yBot = L.stackBaseY + i * (L.tierH + L.gapH);
        const platter = markNamedPart(makeMesh(`db_tier_platter_${i + 1}`, platterGeo, matShell));
        platter.position.set(0, yBot, 0);
        animGroup.add(platter);
        if (i === L.tierCount - 1) topPlatterMesh = platter;

        // Front status-LED bay embedded into platter front wall
        const ledBezel = makeMesh(`db_tier_led_bezel_${i + 1}`, ledBezelGeo, matDarkTrim);
        ledBezel.position.set(0, yBot + L.tierH * 0.50, L.rCyl - 0.010 * S);
        animGroup.add(ledBezel);

        for (let k = -1; k <= 1; k++) {
            const pip = makeMesh(`db_tier_${i + 1}_led_${k + 2}`, ledPipGeo, k === 1 && i === L.tierCount - 1 ? matMetal : matGlow, false);
            pip.position.set(k * 0.048 * S, yBot + L.tierH * 0.50, L.rCyl + 0.010 * S);
            animGroup.add(pip);
        }

        // Inter-tier glowing data-bus spacer ring
        if (i < L.tierCount - 1) {
            const busRing = makeMesh(`db_bus_ring_${i + 1}`, busGeo, matGlow, false);
            busRing.position.set(0, yBot + L.tierH - 0.008 * S, 0);
            busRing.scale.set(1, (L.gapH + 0.016 * S) / L.gapH, 1);
            animGroup.add(busRing);
        }
    }
    platterGeo.dispose();
    busGeo.dispose();
    ledBezelGeo.dispose();
    ledPipGeo.dispose();

    // 4. Side vertical clamping rails & chunky 1.5x hex rivets (±X)
    const railH = L.stackTotalH + 0.02 * S;
    const railGeo = makeRoundedBox(0.056 * S, railH, 0.092 * S, 0.014 * S, 2, roleProfile.smoothness);
    const rivetGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.022 * S, 6);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`db_clamp_rail_${sideTag}`, railGeo, matMetal));
        rail.position.set(sx * (L.rCyl - 0.004 * S), L.stackMidY, 0);
        animGroup.add(rail);

        for (const [ryIdx, yFrac] of [0.16, 0.84].entries()) {
            const rivet = makeMesh(`db_rail_rivet_${sideTag}_${ryIdx + 1}`, rivetGeo, matDarkTrim);
            rivet.rotation.z = Math.PI * 0.5;
            rivet.position.set(sx * (L.rCyl + 0.024 * S), L.stackBaseY + railH * yFrac, 0);
            animGroup.add(rivet);
        }
    }
    railGeo.dispose();
    rivetGeo.dispose();

    // 5. Rear I/O manifold, heatsink fins & braided fiber conduits (-Z for BACK 3/4 polish)
    const rearPanelH = L.stackTotalH * 0.78;
    const rearManifold = markNamedPart(makeMesh(
        'db_rear_io_manifold',
        makeRecessedPanel(L.rCyl * 0.78, rearPanelH, 0.072 * S, 0.028 * S, 0.026 * S, 0.008 * S),
        matDarkTrim
    ));
    rearManifold.rotation.y = Math.PI;
    rearManifold.position.set(0, L.stackMidY, -(L.rCyl - 0.016 * S));
    animGroup.add(rearManifold);

    const finGeo = makeRoundedBox(0.022 * S, rearPanelH * 0.68, 0.036 * S, 0.006 * S, 2, 2.4);
    for (const fx of [-0.075 * S, 0, 0.075 * S]) {
        const finIdx = fx < 0 ? 'r' : fx > 0 ? 'l' : 'c';
        const fin = makeMesh(`db_rear_fin_${finIdx}`, finGeo, matMetal);
        fin.position.set(fx, L.stackMidY, -(L.rCyl + 0.010 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sx of [-1, 1]) {
        const cableTag = sx > 0 ? 'l' : 'r';
        const conduitPts = [
            [sx * 0.09 * S, L.stackBaseY + L.tierH * 0.55, -(L.rCyl - 0.01 * S)],
            [sx * 0.13 * S, L.stackBaseY + L.tierH * 0.25, -(L.rCyl + 0.075 * S)],
            [sx * 0.14 * S, L.plinthH + 0.03 * S, -(L.rCyl + 0.055 * S)],
            [sx * 0.14 * S, L.plinthH - 0.015 * S, -(L.rCyl + 0.015 * S)]
        ];
        const conduit = makeMesh(
            `db_rear_conduit_${cableTag}`,
            makeTaperedTube(conduitPts, 0.018 * S, 12, 8, { profile: 'round' }),
            matMetal
        );
        animGroup.add(conduit);
    }

    // 6. Top-down circular storage dial, brushed bezel & glass-domed core_pivot
    const topDialDia = L.rCyl * 1.48;
    const matTopDial = makeCanvasDecal('mat_db_top_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#121926';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#334155';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.39, -Math.PI * 0.5, Math.PI * 0.85);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.29, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let a = 0; a < 12; a++) {
            const ang = (a / 12) * Math.PI * 2;
            ctx2d.strokeStyle = a % 3 === 0 ? '#FFFFFF' : '#64748B';
            ctx2d.lineWidth = a % 3 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.43, cy + Math.sin(ang) * h * 0.43);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.47, cy + Math.sin(ang) * h * 0.47);
            ctx2d.stroke();
        }
    }, {
        size: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10,
        nightUseAccent: true
    });
    if (topPlatterMesh) {
        mountSurfaceDecal('db_top_storage_dial', topPlatterMesh, matTopDial, [topDialDia, topDialDia], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const domeCollarProfile = [
        [0, 0],
        [L.rDome * 1.18, 0],
        [L.rDome * 1.18, 0.022 * S],
        [L.rDome * 1.04, 0.036 * S],
        [0, 0.036 * S]
    ];
    const domeCollar = makeMesh('db_top_dome_collar', makeLatheProfile(domeCollarProfile, lodSeg(24, 16)), matMetal);
    domeCollar.position.set(0, L.stackTopY - 0.008 * S, 0);
    animGroup.add(domeCollar);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.stackTopY + L.domeH * 0.46, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    corePivot.add(makeMesh(
        'db_core_crystal',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0))),
        matGlow,
        false
    ));

    const domePts = [[0, 0], [L.rDome, 0]];
    const domeSteps = 8;
    for (let s = 1; s <= domeSteps; s++) {
        const th = (s / domeSteps) * Math.PI * 0.5;
        domePts.push([Math.cos(th) * L.rDome, Math.sin(th) * L.domeH]);
    }
    domePts.push([0, L.domeH]);
    const topDome = markNamedPart(makeMesh('db_top_glass_dome', makeLatheProfile(domePts, lodSeg(24, 16)), matGlass, false));
    topDome.position.set(0, L.stackTopY + 0.012 * S, 0);
    animGroup.add(topDome);

    // 7. Optional orbiting telemetry ring & data-packet satellites
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.stackMidY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, lodSeg(28, 18));
        const ringMesh = makeMesh('db_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.set(Math.PI * 0.5 + 0.34, 0, 0.20);
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const pktGeo = makeRoundedBox(0.084 * S, 0.056 * S, 0.056 * S, 0.014 * S, 2, 2.5);
        const pktPipGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
        for (const [idx, sgn] of [-1, 1].entries()) {
            const pkt = makeMesh(`db_orbit_packet_${idx + 1}`, pktGeo, matShell);
            pkt.position.set(sgn * L.rOrbit, sgn * 0.095 * S, 0);
            const pktPip = makeMesh(`db_orbit_pip_${idx + 1}`, pktPipGeo, matGlow, false);
            pktPip.position.set(sgn * (L.rOrbit + 0.040 * S), sgn * 0.095 * S, 0);
            ringPivot.add(pkt, pktPip);
        }
        pktGeo.dispose();
        pktPipGeo.dispose();
    }

    // 8. Standard socket & analytical colliders
    addSocket('label_anchor', animGroup, [0, L.stackTopY + L.domeH + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinth, { name: 'col_db_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_db_stack', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });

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