// Asset: glass_bulb_idea_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Sculpted blown-glass lightbulb showcase icon with brushed Edison socket, glowing filament core, and orbiting halo.

export const meta = {
    id: 'glass_bulb_idea_icon',
    name: 'Glass Bulb Idea Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'lightbulb', 'idea', 'glass', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_idea', options: ['amber_idea', 'saas_cobalt', 'mint_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bulbRoundness: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        rayCount: { type: 'number', group: 'structure', default: 5, min: 0, max: 7, step: 1 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Amber Idea Bulb', values: { colorway: 'amber_idea', accentColor: '', bulbRoundness: 1.0, rayCount: 5, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Mint Bulb', values: { colorway: 'mint_studio', accentColor: '', bulbRoundness: 0.88, rayCount: 0, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Eureka Crown', values: { colorway: 'amber_idea', accentColor: '#FFD54F', bulbRoundness: 1.18, rayCount: 7, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Cobalt Spark', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', bulbRoundness: 1.06, rayCount: 5, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Cobalt Studio', values: { colorway: 'saas_cobalt', accentColor: '#FF9E2C', bulbRoundness: 0.94, rayCount: 3, hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['glass_rocket_launch_icon', 'glass_gear_settings_icon', 'glass_shield_security_icon', 'glass_chart_growth_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_idea', 'saas_cobalt', 'mint_studio'], 'amber_idea');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bulbRoundness = clamp(options.bulbRoundness, 0.88, 1.18, 1.0);
    const rayCount = clampInt(options.rayCount, 0, 7, 5);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bulbRoundness, rayCount, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        amber_idea: { metal: '#D4A24C', ceramic: '#F2ECE1', plinth: '#262B34', glass: '#DCEFF8', glow: '#FF9E2C', copper: '#C87D4B' },
        saas_cobalt: { metal: '#5B8CE8', ceramic: '#E8EEF5', plinth: '#1E2430', glass: '#C6E7FA', glow: '#00E5FF', copper: '#9BB4D6' },
        mint_studio: { metal: '#4FA87B', ceramic: '#ECF6F1', plinth: '#232F2D', glass: '#D4F5EA', glow: '#5EE6A0', copper: '#B89D64' }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_idea;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = 0.15 * S;
    const socketBotY = plinthH - 0.015 * S;
    const socketH = 0.24 * S;
    const socketTopY = socketBotY + socketH;
    const bulbBotY = socketTopY - 0.018 * S;
    const bulbH = 0.68 * S;
    const rBulb = 0.275 * S * bulbRoundness;

    const L = strictLayout({
        S,
        plinthW: 0.66 * S,
        plinthH,
        plinthD: 0.56 * S,
        socketBotY,
        socketH,
        socketTopY,
        rSocket: 0.135 * S,
        rNeck: 0.128 * S,
        bulbBotY,
        bulbH,
        bulbTopY: bulbBotY + bulbH,
        bulbCenterY: bulbBotY + bulbH * 0.58,
        rBulb,
        rOrbit: rBulb + 0.125 * S
    });

    const matPlinth = makeMat('mat_bulb_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matCeramic = makeMat('mat_bulb_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.44, metalness: 0.04
    });
    const matMetal = makeMat('mat_bulb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_bulb_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_bulb_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide,
        transparentLayer: 'outer', hdrClearcoat: 0.90, hdrClearcoatRoughness: 0.06
    });
    const matGlow = makeMat('mat_bulb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_idea;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bulb_plinth) matByName.mat_bulb_plinth.color.set(p.plinth);
        if (matByName.mat_bulb_ceramic) matByName.mat_bulb_ceramic.color.set(p.ceramic);
        if (matByName.mat_bulb_metal) matByName.mat_bulb_metal.color.set(p.metal);
        if (matByName.mat_bulb_copper) matByName.mat_bulb_copper.color.set(p.copper);
        if (matByName.mat_bulb_glass) matByName.mat_bulb_glass.color.set(p.glass);
        if (matByName.mat_bulb_glow) {
            matByName.mat_bulb_glow.color.set(g);
            setDayEmissive(matByName.mat_bulb_glow, g, 0.42);
            setNightEmissive(matByName.mat_bulb_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.105 * S, 0.026 * S, 0.105 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.38), 0.013 * S, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthTrimGeo = makeLatheProfile([
        [0, 0],
        [L.rSocket * 1.48, 0],
        [L.rSocket * 1.44, 0.022 * S],
        [L.rSocket * 1.18, 0.036 * S],
        [0, 0.036 * S]
    ], lodSeg(24, 16));
    const plinthTrim = markNamedPart(makeMesh('plinth_trim_ring', plinthTrimGeo, matCeramic));
    plinthTrim.position.set(0, L.plinthH - 0.008 * S, 0);
    animGroup.add(plinthTrim);

    const rearVent = makeMesh('plinth_rear_vent', makeRecessedPanel(L.plinthW * 0.52, L.plinthH * 0.56, 0.034 * S, 0.020 * S, 0.018 * S, 0.005 * S), matPlinth);
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.008 * S);
    const rearClip = makeMesh('plinth_rear_clip', makeRoundedBox(0.14 * S, 0.044 * S, 0.036 * S, 0.008 * S, 2, 2.4), matMetal);
    rearClip.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 - 0.006 * S);
    animGroup.add(rearVent, rearClip);

    const plaqueBezel = markNamedPart(makeMesh('plaque_bezel', makeRoundedBox(0.32 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    const matPlaque = makeCanvasDecal('mat_idea_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121720';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(72, h * 0.5, 28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#121720';
        ctx2d.beginPath();
        ctx2d.arc(72, h * 0.5, 13, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IDEA SPARK', 124, h * 0.46, w - 156);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(124, h * 0.72, 180, 10);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('plaque_face', plaqueBezel, matPlaque, [0.27 * S, 0.066 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const socketGeo = makeLatheProfile([
        [0, 0],
        [L.rSocket * 0.86, 0],
        [L.rSocket * 0.98, 0.032 * S],
        [L.rSocket, 0.065 * S],
        [L.rSocket * 0.98, 0.185 * S],
        [L.rSocket * 1.08, 0.212 * S],
        [L.rSocket * 1.04, L.socketH],
        [0, L.socketH]
    ], lodSeg(24, 16));
    const socketCup = markNamedPart(makeMesh('bulb_socket_cup', socketGeo, matMetal));
    socketCup.position.set(0, L.socketBotY, 0);
    animGroup.add(socketCup);

    const threadGeo = new THREE.TorusGeometry(L.rSocket * 1.01, 0.015 * S, 8, lodSeg(22, 14));
    for (let i = 0; i < 3; i++) {
        const thread = makeMesh(`bulb_thread_${i}`, threadGeo, matMetal);
        thread.rotation.set(Math.PI * 0.5, 0, 0.045);
        thread.position.set(0, L.socketBotY + (0.068 + i * 0.044) * S, 0);
        animGroup.add(thread);
    }
    threadGeo.dispose();

    const insulatorGeo = makeLatheProfile([
        [0, 0],
        [L.rSocket * 1.05, 0],
        [L.rSocket * 1.02, 0.028 * S],
        [L.rNeck * 0.98, 0.042 * S],
        [0, 0.042 * S]
    ], lodSeg(20, 14));
    const insulatorCap = makeMesh('bulb_insulator_cap', insulatorGeo, matPlinth);
    insulatorCap.position.set(0, L.socketTopY - 0.018 * S, 0);
    animGroup.add(insulatorCap);

    const neckCollarGeo = new THREE.TorusGeometry(L.rNeck * 1.03, 0.018 * S, 8, lodSeg(22, 14));
    const neckCollar = markNamedPart(makeMesh('bulb_neck_collar', neckCollarGeo, matCeramic));
    neckCollar.rotation.x = Math.PI * 0.5;
    neckCollar.position.set(0, L.socketTopY + 0.008 * S, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const gasketGeo = new THREE.TorusGeometry(L.rNeck * 0.99, 0.010 * S, 8, lodSeg(20, 14));
    const neckGasket = makeMesh('bulb_neck_gasket', gasketGeo, matPlinth);
    neckGasket.rotation.x = Math.PI * 0.5;
    neckGasket.position.set(0, L.socketTopY + 0.026 * S, 0);
    animGroup.add(neckGasket);
    gasketGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rivet = makeMesh(`socket_rivet_${i}`, rivetGeo, matCeramic);
        rivet.position.set(Math.cos(ang) * L.rSocket * 1.06, L.socketBotY + 0.212 * S, Math.sin(ang) * L.rSocket * 1.06);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const stemH = (L.bulbCenterY - 0.11 * S) - (L.socketTopY - 0.015 * S);
    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.044 * S, 0],
        [0.032 * S, stemH * 0.35],
        [0.024 * S, stemH * 0.85],
        [0.036 * S, stemH],
        [0, stemH]
    ], lodSeg(16, 12));
    const glassStem = markNamedPart(makeMesh('bulb_glass_stem', stemGeo, matCeramic));
    glassStem.position.set(0, L.socketTopY - 0.015 * S, 0);
    animGroup.add(glassStem);

    const stemTopY = L.socketTopY - 0.015 * S + stemH;
    for (const sx of [-1, 1]) {
        const wireGeo = makeTaperedTube([
            [sx * 0.018 * S, stemTopY - 0.015 * S, 0],
            [sx * 0.048 * S, stemTopY + 0.045 * S, 0],
            [sx * 0.084 * S, L.bulbCenterY + 0.018 * S, 0]
        ], 0.010 * S, 12, 8);
        animGroup.add(makeMesh(`bulb_electrode_${sx > 0 ? 'l' : 'r'}`, wireGeo, matCopper));

        const clipGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        const clip = makeMesh(`filament_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matMetal);
        clip.position.set(sx * 0.084 * S, L.bulbCenterY + 0.018 * S, 0);
        animGroup.add(clip);
        clipGeo.dispose();
    }

    const bridgeBead = makeMesh('filament_bridge_bead', makeRoundedBox(0.11 * S, 0.028 * S, 0.028 * S, 0.010 * S, 2, 2.4), matCeramic);
    bridgeBead.position.set(0, stemTopY + 0.042 * S, 0);
    animGroup.add(bridgeBead);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bulbCenterY + 0.02 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.9 }
    }));

    const filamentGeo = makeTaperedTube([
        [-0.082 * S, -0.008 * S, 0],
        [-0.060 * S, 0.082 * S, 0.018 * S],
        [0, 0.018 * S, -0.018 * S],
        [0.060 * S, 0.082 * S, 0.018 * S],
        [0.082 * S, -0.008 * S, 0]
    ], 0.014 * S, 20, 8);
    corePivot.add(makeMesh('idea_filament_coil', filamentGeo, matGlow, false));

    const sparkCore = makeMesh('idea_spark_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0))), matGlow, false);
    sparkCore.position.set(0, 0.045 * S, 0);
    corePivot.add(sparkCore);

    const bulbGeo = makeLatheProfile([
        [0, 0],
        [L.rNeck * 0.88, 0],
        [L.rNeck, 0.06 * S],
        [L.rNeck * 1.08, 0.13 * S],
        [L.rBulb * 0.64, 0.21 * S],
        [L.rBulb * 0.90, 0.30 * S],
        [L.rBulb, 0.40 * S],
        [L.rBulb * 0.95, 0.50 * S],
        [L.rBulb * 0.77, 0.59 * S],
        [L.rBulb * 0.46, 0.652 * S],
        [0, L.bulbH]
    ], lodSeg(28, 18));
    const bulbDome = markNamedPart(makeMesh('bulb_glass_dome', bulbGeo, matGlass, false));
    bulbDome.position.set(0, L.bulbBotY, 0);
    animGroup.add(bulbDome);

    if (rayCount > 0) {
        const raysPivot = markNamedPart(mountPivotAtLocal('rays_pivot', animGroup, [0, L.bulbCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.0 }
        }));
        const rayGeo = makeLatheProfile([
            [0, -0.052 * S],
            [0.014 * S, -0.036 * S],
            [0.025 * S, 0.012 * S],
            [0.020 * S, 0.044 * S],
            [0, 0.058 * S]
        ], 10);
        const maxSpan = 1.24;
        const rRayDist = L.rBulb + 0.115 * S;
        for (let i = 0; i < rayCount; i++) {
            const ang = rayCount === 1 ? 0 : -maxSpan + (i / (rayCount - 1)) * (maxSpan * 2);
            const rayMesh = makeMesh(`idea_spark_ray_${i}`, rayGeo, matGlow, false);
            rayMesh.position.set(Math.sin(ang) * rRayDist, Math.cos(ang) * rRayDist, 0);
            rayMesh.rotation.z = -ang;
            rayMesh.userData.allowFloat = true;
            raysPivot.add(rayMesh);
        }
        rayGeo.dispose();
    }

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bulbCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.7 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, lodSeg(28, 18));
        const ringMesh = makeMesh('idea_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.set(0.48, 0, 0.24);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
        for (const [idx, sgn] of [-1, 1].entries()) {
            const nodeMesh = makeMesh(`idea_orbit_node_${idx}`, nodeGeo, idx === 0 ? matGlow : matCeramic, false);
            nodeMesh.position.set(sgn * L.rOrbit * 0.96, sgn * L.rOrbit * 0.22, -sgn * L.rOrbit * 0.12);
            nodeMesh.userData.allowFloat = true;
            ringPivot.add(nodeMesh);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.bulbTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinth, { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([socketCup, bulbDome], { name: 'col_bulb_body', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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