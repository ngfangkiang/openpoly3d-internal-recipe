// Asset: iso_holo_cloud_server | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Isometric Holographic Cloud-Server Icon: modular stacked blade rack, recessed front bays & rear cooling vents,
// top emitter lens, dual-layer holographic cloud core (core_pivot), orbital data ring (ring_1_pivot), and telemetry plinth.

export const meta = {
    id: 'iso_holo_cloud_server',
    name: 'Isometric Holographic Cloud-Server Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'holographic_display'],
    sceneTags: ['ui', 'icon', 'cloud', 'server', 'hologram', 'isometric', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cloud_cyan', options: ['cloud_cyan', 'aurora_violet', 'emerald_edge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        serverTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cloud Cyan Stack',
            values: { colorway: 'cloud_cyan', accentColor: '', serverTiers: 3, hasOrbitRing: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Edge Micro Node',
            values: { colorway: 'emerald_edge', accentColor: '', serverTiers: 2, hasOrbitRing: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Hyperscale Cluster',
            values: { colorway: 'aurora_violet', accentColor: '', serverTiers: 4, hasOrbitRing: true, hasPedestal: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Telemetry Glow',
            values: { colorway: 'cloud_cyan', accentColor: '#00E5FF', serverTiers: 3, hasOrbitRing: true, hasPedestal: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Standalone Dock Tower',
            values: { colorway: 'emerald_edge', accentColor: '#FF9E2C', serverTiers: 4, hasOrbitRing: false, hasPedestal: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'iso_holo_database_cylinder',
        'iso_holo_shield_vault',
        'iso_holo_analytics_chart',
        'iso_holo_ai_chip'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeImplicitBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cloud_cyan', 'aurora_violet', 'emerald_edge'], 'cloud_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const serverTiers = clampInt(options.serverTiers, 2, 4, 3);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, serverTiers, hasOrbitRing, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        cloud_cyan: { body: '#E6EDF5', metal: '#2F6FD6', trim: '#232934', glass: '#9CEBFF', glow: '#00E5FF' },
        aurora_violet: { body: '#ECE8F6', metal: '#6E4BC4', trim: '#262133', glass: '#D0B3FF', glow: '#B84DFF' },
        emerald_edge: { body: '#E5F2EE', metal: '#2B8A6E', trim: '#1F2D2B', glass: '#9FF5DC', glow: '#00E699' }
    };
    const pal = PALETTES[colorway] || PALETTES.cloud_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.13 * S : 0;
    const deckH = hasPedestal ? 0.026 * S : 0;
    const footH = 0.026 * S;
    const tierH = 0.125 * S;
    const spacerH = 0.022 * S;
    const stackBaseY = hasPedestal ? (plinthH + deckH - 0.006 * S) : (footH - 0.006 * S);
    const stackSpanH = serverTiers * tierH + (serverTiers - 1) * spacerH;
    const stackTopY = stackBaseY + stackSpanH;
    const emitterH = 0.056 * S;
    const cloudCenterY = stackTopY + emitterH + 0.25 * S;

    const L = strictLayout({
        S,
        serverTiers,
        hasOrbitRing,
        hasPedestal,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.72 * S,
        deckH,
        footH,
        tierW: 0.56 * S,
        tierH,
        tierD: 0.52 * S,
        spacerH,
        stackBaseY,
        stackSpanH,
        stackTopY,
        emitterH,
        rEmitter: 0.145 * S,
        cloudCenterY,
        rOrbit: 0.37 * S,
        rRingTube: 0.014 * S,
        rRivet: 0.013 * S
    });

    const matBody = makeMat('mat_cloud_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_cloud_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_cloud_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_cloud_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.28 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });
    const matGlow = makeMat('mat_cloud_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cloud_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cloud_body) matByName.mat_cloud_body.color.set(p.body);
        if (matByName.mat_cloud_trim) matByName.mat_cloud_trim.color.set(p.trim);
        if (matByName.mat_cloud_metal) matByName.mat_cloud_metal.color.set(p.metal);
        if (matByName.mat_cloud_glass) {
            matByName.mat_cloud_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_cloud_glass, g, 0.08);
            setNightEmissive(matByName.mat_cloud_glass, g, 0.28);
        }
        if (matByName.mat_cloud_glow) {
            matByName.mat_cloud_glow.color.set(g);
            setDayEmissive(matByName.mat_cloud_glow, g, 0.38);
            setNightEmissive(matByName.mat_cloud_glow, g, 1.55);
        }
    });

    if (L.hasPedestal) {
        const plinthBase = markNamedPart(makeMesh(
            'cloud_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matTrim
        ));
        plinthBase.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthBase);

        const plinthDeck = markNamedPart(makeMesh(
            'cloud_plinth_deck',
            makeRoundedBox(L.plinthW - 0.06 * S, L.deckH, L.plinthD - 0.06 * S, 0.014 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        plinthDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.004 * S, 0);
        animGroup.add(plinthDeck);

        const plinthFootGeo = makeRoundedBox(0.105 * S, L.footH, 0.105 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, plinthFootGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        plinthFootGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh(
            'cloud_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_cloud_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(46, h * 0.5, 16, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#F2F7FC';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CLOUD NODE 01', 84, h * 0.38, w - 110);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 24px monospace';
            ctx2d.fillText('SYNC 99.99% // ONLINE', 84, h * 0.70, w - 110);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('cloud_plaque_screen', plaqueBezel, matPlaque, [0.29 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    } else {
        const rackFootGeo = makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rackFootGeo, matTrim);
                foot.position.set(sx * (L.tierW * 0.38), L.footH * 0.5, sz * (L.tierD * 0.36));
                animGroup.add(foot);
            }
        }
        rackFootGeo.dispose();
    }

    const tierGeo = makeRoundedBox(L.tierW, L.tierH, L.tierD, 0.026 * S, 3, roleProfile.smoothness);
    const spacerGeo = makeRoundedBox(L.tierW - 0.064 * S, L.spacerH + 0.012 * S, L.tierD - 0.064 * S, 0.010 * S, 2, 2.4);
    const frontBayGeo = makeRecessedPanel(L.tierW * 0.72, L.tierH * 0.56, 0.036 * S, 0.018 * S, 0.020 * S, 0.005 * S, { face: '+z' });
    const rearVentGeo = makeRecessedPanel(L.tierW * 0.68, L.tierH * 0.54, 0.036 * S, 0.018 * S, 0.020 * S, 0.005 * S, { face: '-z' });
    const ledStripGeo = makeRoundedBox(L.tierW * 0.42, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const ledDotGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

    for (let i = 0; i < L.serverTiers; i++) {
        const tierY = L.stackBaseY + i * (L.tierH + L.spacerH) + L.tierH * 0.5;
        const chassis = markNamedPart(makeMesh(`server_tier_${i}_chassis`, tierGeo, matBody));
        chassis.position.set(0, tierY, 0);
        animGroup.add(chassis);

        const frontBay = makeMesh(`server_tier_${i}_front_bay`, frontBayGeo, matTrim);
        frontBay.position.set(0, tierY, L.tierD * 0.5 + 0.010 * S);
        animGroup.add(frontBay);

        const ledStrip = makeMesh(`server_tier_${i}_led_bar`, ledStripGeo, matGlow, false);
        ledStrip.position.set(-0.045 * S, tierY, L.tierD * 0.5 + 0.016 * S);
        animGroup.add(ledStrip);

        const ledDot = makeMesh(`server_tier_${i}_led_dot`, ledDotGeo, matGlow, false);
        ledDot.position.set(L.tierW * 0.24, tierY, L.tierD * 0.5 + 0.018 * S);
        animGroup.add(ledDot);

        const rearVent = makeMesh(`server_tier_${i}_rear_vent`, rearVentGeo, matTrim);
        rearVent.position.set(0, tierY, -(L.tierD * 0.5 + 0.010 * S));
        animGroup.add(rearVent);

        if (i < L.serverTiers - 1) {
            const spacer = makeMesh(`server_tier_${i}_spacer`, spacerGeo, matTrim);
            spacer.position.set(0, tierY + L.tierH * 0.5 + L.spacerH * 0.5, 0);
            animGroup.add(spacer);
        }
    }
    tierGeo.dispose();
    spacerGeo.dispose();
    frontBayGeo.dispose();
    rearVentGeo.dispose();
    ledStripGeo.dispose();
    ledDotGeo.dispose();

    const railH = L.stackSpanH + 0.016 * S;
    const railMidY = L.stackBaseY + L.stackSpanH * 0.5;
    const railGeo = makeRoundedBox(0.044 * S, railH, 0.044 * S, 0.012 * S, 2, 2.5);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const rail = makeMesh(`rack_rail_${tag}`, railGeo, matMetal);
            rail.position.set(sx * (L.tierW * 0.5 - 0.008 * S), railMidY, sz * (L.tierD * 0.5 - 0.008 * S));
            animGroup.add(rail);

            for (const sy of [-1, 1]) {
                const rivet = makeMesh(`rack_rivet_${tag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBody);
                rivet.position.set(
                    sx * (L.tierW * 0.5 + 0.010 * S),
                    railMidY + sy * (railH * 0.36),
                    sz * (L.tierD * 0.5 - 0.008 * S)
                );
                animGroup.add(rivet);
            }
        }

        const sideIntake = makeMesh(
            `rack_side_intake_${sx > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.032 * S, L.stackSpanH * 0.68, L.tierD * 0.54, 0.018 * S, 0.016 * S, 0.005 * S, { face: sx > 0 ? '+x' : '-x' }),
            matMetal
        );
        sideIntake.position.set(sx * (L.tierW * 0.5 + 0.008 * S), railMidY, 0);
        animGroup.add(sideIntake);
    }
    railGeo.dispose();
    rivetGeo.dispose();

    const emitterCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rEmitter * 1.18, 0],
        [L.rEmitter * 1.14, L.emitterH * 0.45],
        [L.rEmitter * 0.94, L.emitterH],
        [0, L.emitterH]
    ], 24, null, 35);
    const emitterCollar = markNamedPart(makeMesh('cloud_emitter_collar', emitterCollarGeo, matMetal));
    emitterCollar.position.set(0, L.stackTopY - 0.008 * S, 0);
    animGroup.add(emitterCollar);

    const emitterLensGeo = makeLatheProfile([
        [0, 0],
        [L.rEmitter * 0.78, 0],
        [L.rEmitter * 0.74, 0.018 * S],
        [L.rEmitter * 0.42, 0.028 * S],
        [0, 0.032 * S]
    ], 20, null, 40);
    const emitterLens = makeMesh('cloud_emitter_lens', emitterLensGeo, matGlass, false);
    emitterLens.position.set(0, L.stackTopY + L.emitterH - 0.014 * S, 0);
    animGroup.add(emitterLens);

    const emitterGlowRing = makeMesh('cloud_emitter_glow_ring', new THREE.TorusGeometry(L.rEmitter * 0.84, 0.010 * S, 8, 24), matGlow, false);
    emitterGlowRing.rotation.x = Math.PI * 0.5;
    emitterGlowRing.position.set(0, L.stackTopY + L.emitterH - 0.006 * S, 0);
    animGroup.add(emitterGlowRing);

    const antennaMast = makeMesh('uplink_antenna_mast', makeRoundedBox(0.022 * S, 0.14 * S, 0.022 * S, 0.006 * S, 2, 2.4), matMetal);
    antennaMast.position.set(L.tierW * 0.34, L.stackTopY + 0.062 * S, -L.tierD * 0.30);
    const antennaTip = makeMesh('uplink_antenna_tip', new THREE.SphereGeometry(0.020 * S, 10, 8), matGlow, false);
    antennaTip.position.set(L.tierW * 0.34, L.stackTopY + 0.138 * S, -L.tierD * 0.30);
    animGroup.add(antennaMast, antennaTip);

    const beamBotY = L.stackTopY + L.emitterH - 0.012 * S;
    const beamH = (L.cloudCenterY - 0.05 * S) - beamBotY;
    const beamGeo = makeLatheProfile([
        [0, 0],
        [L.rEmitter * 0.54, 0],
        [L.rEmitter * 0.82, beamH],
        [0, beamH]
    ], 18, null, 45);
    const uplinkBeam = makeMesh('holo_uplink_beam', beamGeo, matGlass, false);
    uplinkBeam.position.set(0, beamBotY, 0);
    uplinkBeam.renderOrder = 1;
    animGroup.add(uplinkBeam);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cloudCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.75 }
    }));

    const cloudPrimitivesCore = [
        { pos: [0, 0.03 * S, 0], r: 0.135 * S },
        { pos: [-0.145 * S, -0.025 * S, 0], r: 0.105 * S },
        { pos: [0.145 * S, -0.025 * S, 0], r: 0.105 * S },
        { pos: [-0.070 * S, 0.075 * S, 0.010 * S], r: 0.092 * S },
        { pos: [0.085 * S, 0.055 * S, -0.010 * S], r: 0.085 * S }
    ];
    const cloudCoreGeo = makeImplicitBlob(cloudPrimitivesCore, { resolution: 20, blend: 0.045 * S, seed: 11 });
    const cloudCore = markNamedPart(makeMesh('holo_cloud_core', cloudCoreGeo, matGlow, false));
    cloudCore.userData.allowFloat = true;
    corePivot.add(cloudCore);

    const cloudPrimitivesShell = cloudPrimitivesCore.map((p) => ({ pos: p.pos, r: p.r * 1.16 }));
    const cloudShellGeo = makeImplicitBlob(cloudPrimitivesShell, { resolution: 20, blend: 0.055 * S, seed: 11 });
    const cloudShell = markNamedPart(makeMesh('holo_cloud_shell', cloudShellGeo, matGlass, false));
    cloudShell.userData.allowFloat = true;
    cloudShell.renderOrder = 2;
    corePivot.add(cloudShell);

    const coreGlyph = makeMesh(
        'holo_cloud_glyph',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0))),
        matBody,
        false
    );
    coreGlyph.position.set(0, 0.01 * S, 0.155 * S);
    coreGlyph.userData.allowFloat = true;
    corePivot.add(coreGlyph);

    if (L.hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cloudCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const orbitGroup = new THREE.Group();
        orbitGroup.name = 'orbit_ring_tilt';
        orbitGroup.rotation.set(0.32, 0, -0.22);
        ringPivot.add(orbitGroup);

        const orbitRingGeo = new THREE.TorusGeometry(L.rOrbit, L.rRingTube, 8, 32);
        const orbitRing = markNamedPart(makeMesh('cloud_orbit_ring', orbitRingGeo, matMetal, false));
        orbitRing.rotation.x = Math.PI * 0.5;
        orbitRing.userData.allowFloat = true;
        orbitGroup.add(orbitRing);
        orbitRingGeo.dispose();

        const orbitGlowGeo = new THREE.TorusGeometry(L.rOrbit - 0.024 * S, 0.007 * S, 6, 28);
        const orbitGlow = makeMesh('cloud_orbit_glow', orbitGlowGeo, matGlow, false);
        orbitGlow.rotation.x = Math.PI * 0.5;
        orbitGlow.userData.allowFloat = true;
        orbitGroup.add(orbitGlow);
        orbitGlowGeo.dispose();

        const packetGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.5);
        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2 + 0.4;
            const packet = makeMesh(`orbit_data_node_${k}`, packetGeo, k === 0 ? matGlow : matBody, false);
            packet.position.set(Math.cos(ang) * L.rOrbit, 0, Math.sin(ang) * L.rOrbit);
            packet.rotation.y = -ang;
            packet.userData.allowFloat = true;
            orbitGroup.add(packet);
        }
        packetGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.cloudCenterY + 0.28 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_cloud_server_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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