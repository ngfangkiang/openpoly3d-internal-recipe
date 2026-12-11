// Asset: grid_globe_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'grid_globe_icon',
    name: 'Grid Globe Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'globe', 'network', 'web', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'emerald_web', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        globeSize: { type: 'number', group: 'proportion', default: 0.38, min: 0.32, max: 0.44, step: 0.03 },
        meridianCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SaaS Cobalt Globe', values: { colorway: 'saas_cobalt', accentColor: '', globeSize: 0.38, meridianCount: 6, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Emerald Globe', values: { colorway: 'emerald_web', accentColor: '', globeSize: 0.32, meridianCount: 4, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Atlas', values: { colorway: 'obsidian_gold', accentColor: '', globeSize: 0.44, meridianCount: 8, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Network Telemetry', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', globeSize: 0.38, meridianCount: 6, hasOrbitRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Dense Meridian Crest', values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', globeSize: 0.41, meridianCount: 8, hasOrbitRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cloud_sync_icon', 'shield_lock_icon', 'analytics_bar_icon', 'location_pin_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'emerald_web', 'obsidian_gold'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const globeSize = clamp(options.globeSize, 0.32, 0.44, 0.38);
    const meridianCount = clampInt(options.meridianCount, 4, 8, 6);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, globeSize, meridianCount, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { frame: '#DCE4EC', metal: '#2F6FD6', plinth: '#252A34', glass: '#8FD3F4', glow: '#00E5FF' },
        emerald_web: { frame: '#E8F6F2', metal: '#3B8C5A', plinth: '#243036', glass: '#7CE4C8', glow: '#3FB950' },
        obsidian_gold: { frame: '#2E3440', metal: '#D4A24C', plinth: '#1E2128', glass: '#9CB8D4', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const rGlobe = globeSize * S;
    const plinthH = 0.145 * S;
    const stemH = 0.18 * S;
    const rCradle = rGlobe + 0.068 * S;
    const globeY = plinthH + stemH + rCradle;

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH,
        plinthD: 0.58 * S,
        stemH,
        rGlobe,
        rCore: rGlobe * 0.88,
        rInnerCore: rGlobe * 0.42,
        rEqTube: 0.022 * S,
        rGridTube: 0.015 * S,
        rCradle,
        rOrbit: rGlobe + 0.145 * S,
        globeY,
        meridianLoops: Math.max(2, Math.round(meridianCount / 2)),
        hasOrbitRing
    });

    const matFrame = makeMat('mat_globe_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.60
    });
    const matMetal = makeMat('mat_globe_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_globe_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_globe_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_globe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_globe_frame) matByName.mat_globe_frame.color.set(p.frame);
        if (matByName.mat_globe_metal) matByName.mat_globe_metal.color.set(p.metal);
        if (matByName.mat_globe_plinth) matByName.mat_globe_plinth.color.set(p.plinth);
        if (matByName.mat_globe_glass) matByName.mat_globe_glass.color.set(p.glass);
        if (matByName.mat_globe_glow) {
            matByName.mat_globe_glow.color.set(g);
            setDayEmissive(matByName.mat_globe_glow, g, 0.38);
            setNightEmissive(matByName.mat_globe_glow, g, 1.55);
        }
    });

    // Plinth Base, Leveling Feet, Front Telemetry Plaque & Rear Interface Bay
    const plinth = markNamedPart(makeMesh(
        'globe_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCollar = markNamedPart(makeMesh(
        'globe_plinth_collar',
        makeRoundedBox(L.plinthW * 0.84, 0.036 * S, L.plinthD * 0.82, 0.016 * S, 2, roleProfile.smoothness),
        matFrame
    ));
    plinthCollar.position.set(0, L.plinthH + 0.010 * S, 0);
    animGroup.add(plinthCollar);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`globe_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * L.plinthW * 0.38, 0.013 * S, sz * L.plinthD * 0.36);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
        'globe_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.092 * S, 0.044 * S, 0.012 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_globe_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);

        // Mini grid globe glyph on left
        const cx = 78;
        const cy = h * 0.5;
        const r = 42;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.ellipse(cx, cy, r * 0.48, r, 0, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx - r, cy);
        ctx2d.lineTo(cx + r, cy);
        ctx2d.stroke();

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GLOBAL GRID', 142, h * 0.38, w - 168);

        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(142, h * 0.64, 210, 14);
        ctx2d.fillStyle = '#526074';
        ctx2d.fillRect(364, h * 0.64, 108, 14);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('globe_plaque_face', plaqueBezel, matPlaque, [0.29 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearBay = markNamedPart(makeMesh(
        'globe_rear_vent_bay',
        makeRecessedPanel(0.36 * S, 0.088 * S, 0.042 * S, 0.022 * S, 0.024 * S, 0.006 * S),
        matFrame
    ));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.012 * S);
    animGroup.add(rearBay);

    const rearPort = makeMesh('globe_rear_port_trim', makeRoundedBox(0.14 * S, 0.032 * S, 0.024 * S, 0.006 * S, 2, 2.5), matMetal);
    rearPort.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rearPort);

    for (const sx of [-1, 1]) {
        const lug = makeMesh(`globe_rear_lug_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.048 * S, 0.052 * S, 0.032 * S, 0.008 * S, 2, 2.5), matMetal);
        lug.position.set(sx * 0.24 * S, L.plinthH * 0.52, -L.plinthD * 0.5 - 0.002 * S);
        animGroup.add(lug);
    }

    // Turned Pedestal Stem & C-Arc Meridian Cradle
    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.125 * S, 0],
        [0.115 * S, 0.032 * S],
        [0.064 * S, 0.068 * S],
        [0.056 * S, L.stemH - 0.035 * S],
        [0.084 * S, L.stemH],
        [0.084 * S, L.stemH + 0.028 * S],
        [0, L.stemH + 0.028 * S]
    ], lodSeg(20, 12));
    const stemMesh = markNamedPart(makeMesh('globe_pedestal_stem', stemGeo, matMetal));
    stemMesh.position.set(0, L.plinthH + 0.016 * S, 0);
    animGroup.add(stemMesh);

    const stemRingGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.024 * S],
        [0, 0.024 * S]
    ], lodSeg(18, 12));
    const stemCollar = makeMesh('globe_stem_collar_ring', stemRingGeo, matFrame);
    stemCollar.position.set(0, L.plinthH + 0.058 * S, 0);
    animGroup.add(stemCollar);

    const cradlePts = [];
    const cradleSamples = 20;
    for (let i = 0; i <= cradleSamples; i++) {
        const t = i / cradleSamples;
        const ang = -Math.PI * 0.5 + t * Math.PI;
        cradlePts.push([
            -Math.cos(ang) * L.rCradle,
            L.globeY + Math.sin(ang) * L.rCradle,
            0
        ]);
    }
    const cradleGeo = makeTaperedTube(cradlePts, 0.028 * S, {
        tubularSeg: lodSeg(28, 16),
        radialSeg: 8,
        profile: 'strap',
        aspect: 0.48,
        widthHint: [0, 0, 1],
        capEnds: true
    });
    const cradleMesh = markNamedPart(makeMesh('globe_cradle_arc', cradleGeo, matFrame));
    animGroup.add(cradleMesh);

    const pinGeo = makeLatheProfile([
        [0, 0],
        [0.044 * S, 0],
        [0.044 * S, 0.026 * S],
        [0.022 * S, 0.032 * S],
        [0.022 * S, 0.092 * S],
        [0, 0.092 * S]
    ], lodSeg(14, 10));
    const southPin = markNamedPart(makeMesh('globe_trunnion_south', pinGeo, matMetal));
    southPin.position.set(0, L.globeY - L.rCradle - 0.014 * S, 0);
    const northPin = markNamedPart(makeMesh('globe_trunnion_north', pinGeo, matMetal));
    northPin.rotation.x = Math.PI;
    northPin.position.set(0, L.globeY + L.rCradle + 0.014 * S, 0);
    animGroup.add(southPin, northPin);

    const capBoltGeo = makeRoundedBox(0.052 * S, 0.022 * S, 0.052 * S, 0.006 * S, 2, 2.4);
    const topBolt = makeMesh('globe_cradle_top_bolt', capBoltGeo, matMetal);
    topBolt.position.set(0, L.globeY + L.rCradle + 0.022 * S, 0);
    const sideBolt = makeMesh('globe_cradle_side_lug', makeRoundedBox(0.034 * S, 0.072 * S, 0.058 * S, 0.008 * S, 2, 2.5), matMetal);
    sideBolt.position.set(-L.rCradle - 0.014 * S, L.globeY, 0);
    animGroup.add(topBolt, sideBolt);
    capBoltGeo.dispose();

    // Spinning Grid Globe Core Assembly (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rInnerCore, 1)));
    const innerCoreMesh = markNamedPart(makeMesh('globe_energy_core', innerCoreGeo, matGlow, false));
    corePivot.add(innerCoreMesh);

    const glassSphereGeo = new THREE.SphereGeometry(L.rCore, lodSeg(24, 14), lodSeg(16, 10));
    const glassSphereMesh = markNamedPart(makeMesh('globe_glass_shell', glassSphereGeo, matGlass, false));
    corePivot.add(glassSphereMesh);

    const eqGeo = new THREE.TorusGeometry(L.rGlobe, L.rEqTube, 8, lodSeg(32, 18));
    const eqMesh = markNamedPart(makeMesh('globe_equator_ring', eqGeo, matMetal));
    eqMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(eqMesh);

    const latAnglesDeg = [-54, -27, 27, 54];
    for (let i = 0; i < latAnglesDeg.length; i++) {
        const rad = (latAnglesDeg[i] * Math.PI) / 180;
        const rLat = Math.cos(rad) * L.rGlobe;
        const yLat = Math.sin(rad) * L.rGlobe;
        const latGeo = new THREE.TorusGeometry(rLat, L.rGridTube, 8, lodSeg(28, 16));
        const latMesh = makeMesh(`globe_latitude_ring_${i + 1}`, latGeo, matMetal);
        latMesh.rotation.x = Math.PI * 0.5;
        latMesh.position.y = yLat;
        corePivot.add(latMesh);
    }

    const merGeo = new THREE.TorusGeometry(L.rGlobe, L.rGridTube, 8, lodSeg(28, 16));
    for (let i = 0; i < L.meridianLoops; i++) {
        const merMesh = makeMesh(`globe_meridian_ring_${i + 1}`, merGeo, matMetal);
        merMesh.rotation.y = (i * Math.PI) / L.meridianLoops;
        corePivot.add(merMesh);
    }
    merGeo.dispose();

    const polarCapGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.062 * S, 0.022 * S],
        [0.036 * S, 0.032 * S],
        [0, 0.032 * S]
    ], lodSeg(14, 10));
    const northCap = makeMesh('globe_polar_cap_n', polarCapGeo, matFrame);
    northCap.position.y = L.rGlobe - 0.016 * S;
    const southCap = makeMesh('globe_polar_cap_s', polarCapGeo, matFrame);
    southCap.rotation.x = Math.PI;
    southCap.position.y = -L.rGlobe + 0.016 * S;
    corePivot.add(northCap, southCap);

    // Cardinal Equator Studs & Asymmetric Network Signal Nodes
    const studGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const stud = makeMesh(`globe_cardinal_stud_${i + 1}`, studGeo, matFrame);
        stud.position.set(Math.cos(a) * L.rGlobe, 0, Math.sin(a) * L.rGlobe);
        corePivot.add(stud);
    }
    studGeo.dispose();

    const nodeGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
    const nodeRingGeo = new THREE.TorusGeometry(0.034 * S, 0.007 * S, 6, 12);
    const signalNodes = [
        { latDeg: 27, lonDeg: 30 },
        { latDeg: 54, lonDeg: 150 },
        { latDeg: 27, lonDeg: 210 },
        { latDeg: -27, lonDeg: 90 },
        { latDeg: -27, lonDeg: 300 },
        { latDeg: -54, lonDeg: 210 }
    ];
    for (let i = 0; i < signalNodes.length; i++) {
        const latR = (signalNodes[i].latDeg * Math.PI) / 180;
        const lonR = (signalNodes[i].lonDeg * Math.PI) / 180;
        const nx = Math.cos(latR) * Math.cos(lonR);
        const ny = Math.sin(latR);
        const nz = Math.cos(latR) * Math.sin(lonR);
        const px = nx * (L.rGlobe + 0.008 * S);
        const py = ny * (L.rGlobe + 0.008 * S);
        const pz = nz * (L.rGlobe + 0.008 * S);

        const pip = makeMesh(`globe_signal_node_${i + 1}`, nodeGeo, matGlow, false);
        pip.position.set(px, py, pz);
        corePivot.add(pip);

        const ring = makeMesh(`globe_signal_collar_${i + 1}`, nodeRingGeo, matFrame);
        ring.position.set(nx * L.rGlobe, ny * L.rGlobe, nz * L.rGlobe);
        ring.lookAt(px * 2, py * 2, pz * 2);
        corePivot.add(ring);
    }
    nodeGeo.dispose();
    nodeRingGeo.dispose();

    // Optional Tilted Orbital Telemetry Ring (ring_1_pivot)
    if (L.hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.globeY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const orbitOffset = makeOffsetGroup(ringPivot, 'orbit_tilt_offset', { rot: [0.36, 0, -0.24] });

        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.015 * S, 8, lodSeg(34, 20));
        const orbitMesh = markNamedPart(makeMesh('globe_orbit_ring', orbitGeo, matMetal));
        orbitMesh.rotation.x = Math.PI * 0.5;
        orbitMesh.userData.allowFloat = true;
        orbitOffset.add(orbitMesh);

        const satAngles = [0.45, Math.PI + 0.85];
        const satBodyGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.048 * S, 0.012 * S, 2, 2.5);
        const satPipGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
        for (let i = 0; i < satAngles.length; i++) {
            const a = satAngles[i];
            const sx = Math.cos(a) * L.rOrbit;
            const sz = Math.sin(a) * L.rOrbit;
            const satBody = makeMesh(`globe_orbit_sat_${i + 1}`, satBodyGeo, matFrame);
            satBody.position.set(sx, 0, sz);
            satBody.rotation.y = -a;
            satBody.userData.allowFloat = true;
            orbitOffset.add(satBody);

            const satPip = makeMesh(`globe_orbit_beacon_${i + 1}`, satPipGeo, matGlow, false);
            satPip.position.set(Math.cos(a) * (L.rOrbit + 0.032 * S), 0, Math.sin(a) * (L.rOrbit + 0.032 * S));
            satPip.userData.allowFloat = true;
            orbitOffset.add(satPip);
        }
        satBodyGeo.dispose();
        satPipGeo.dispose();

        const sleeveGeo = makeRoundedBox(0.046 * S, 0.038 * S, 0.046 * S, 0.010 * S, 2, 2.4);
        for (let i = 0; i < 2; i++) {
            const a = satAngles[i] + Math.PI * 0.5;
            const sleeve = makeMesh(`globe_orbit_sleeve_${i + 1}`, sleeveGeo, matPlinth);
            sleeve.position.set(Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit);
            sleeve.rotation.y = -a;
            sleeve.userData.allowFloat = true;
            orbitOffset.add(sleeve);
        }
        sleeveGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.globeY + L.rCradle + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_grid_globe_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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