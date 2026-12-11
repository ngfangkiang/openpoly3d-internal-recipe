// Asset: circuit_brain_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Blueprint: 3-layer G2 squircle showcase with asymmetric organic-left / PCB-right circuit brain,
// central spinning neural core, rear heatsink service bay, optional telemetry plinth & orbital data ring.

export const meta = {
    id: 'circuit_brain_icon',
    name: 'Circuit Brain AI Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'ai', 'brain', 'circuit', 'neural', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neural_cobalt', options: ['neural_cobalt', 'quantum_gold', 'bio_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.20, min: 0.15, max: 0.28, step: 0.01 },
        orbitNodeCount: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 2 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Neural Cobalt Showcase',
            values: { colorway: 'neural_cobalt', accentColor: '', extrudeDepth: 0.20, orbitNodeCount: 4, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Minimal Icon',
            values: { colorway: 'bio_mint', accentColor: '', extrudeDepth: 0.15, orbitNodeCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Quantum Trophy',
            values: { colorway: 'quantum_gold', accentColor: '', extrudeDepth: 0.28, orbitNodeCount: 6, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Synapse Glow',
            values: { colorway: 'neural_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.22, orbitNodeCount: 4, hasPedestal: true, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Floating Gold Emblem',
            values: { colorway: 'quantum_gold', accentColor: '#FF9E2C', extrudeDepth: 0.24, orbitNodeCount: 2, hasPedestal: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cloud_sync_icon', 'shield_security_icon', 'neural_chip_badge', 'analytics_cube_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neural_cobalt', 'quantum_gold', 'bio_mint'], 'neural_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.15, 0.28, 0.20);
    const rawOrbitNodes = clampInt(options.orbitNodeCount, 0, 6, 4);
    const orbitNodeCount = rawOrbitNodes % 2 === 0 ? rawOrbitNodes : rawOrbitNodes - 1;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, orbitNodeCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        neural_cobalt: { frame: '#DCE4EE', metal: '#2F6FD6', plinth: '#232832', brain: '#E8B8A8', pcb: '#1D3557', glow: '#00E5FF' },
        quantum_gold: { frame: '#F3EAE0', metal: '#D4A24C', plinth: '#2A231E', brain: '#E9C2A6', pcb: '#2C2836', glow: '#FF9E2C' },
        bio_mint: { frame: '#E6F5F0', metal: '#3B8C5A', plinth: '#242E35', brain: '#F0C5B4', pcb: '#1B3B36', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.neural_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const badgeH = 0.72 * S;
    const plinthH = 0.15 * S;
    const stemH = 0.18 * S;
    const badgeCenterY = hasPedestal ? (plinthH + stemH + badgeH * 0.5 - 0.02 * S) : 0;

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH,
        plinthD: 0.54 * S,
        stemH,
        badgeW: 0.76 * S,
        badgeH,
        badgeD: extrudeDepth * S,
        badgeY: badgeCenterY,
        rOrbit: 0.50 * S,
        rOrbitTube: 0.017 * S,
        rOrbitNode: 0.028 * S,
        rSynapse: 0.022 * S,
        rCore: 0.068 * S,
        rBolt: 0.018 * S
    });

    const matFrame = makeMat('mat_brain_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.30, metalness: 0.08, hdrClearcoat: 0.65
    });
    const matMetal = makeMat('mat_brain_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_brain_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matBrain = makeMat('mat_brain_organic', 'organic_skin', {
        color: pal.brain, roughness: 0.44, metalness: 0.04
    });
    const matPcb = makeMat('mat_brain_pcb', 'stone_mineral', {
        color: pal.pcb, roughness: 0.58, metalness: 0.16, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_brain_glass', 'glass_clear', {
        color: '#A8E4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_brain_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neural_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brain_frame) matByName.mat_brain_frame.color.set(p.frame);
        if (matByName.mat_brain_metal) matByName.mat_brain_metal.color.set(p.metal);
        if (matByName.mat_brain_plinth) matByName.mat_brain_plinth.color.set(p.plinth);
        if (matByName.mat_brain_organic) matByName.mat_brain_organic.color.set(p.brain);
        if (matByName.mat_brain_pcb) matByName.mat_brain_pcb.color.set(p.pcb);
        if (matByName.mat_brain_glow) {
            matByName.mat_brain_glow.color.set(g);
            setDayEmissive(matByName.mat_brain_glow, g, 0.38);
            setNightEmissive(matByName.mat_brain_glow, g, 1.55);
        }
    });

    // 1. Optional Pedestal & Front Telemetry Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'telemetry_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaqueDecal = makeCanvasDecal('mat_brain_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(46, h * 0.5, 16, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('NEURAL AI', 82, h * 0.38, w - 108);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 24px monospace';
            ctx2d.fillText('CORE v1.0 // SYNC', 82, h * 0.72, w - 108);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('telemetry_plaque_face', plaqueHousing, matPlaqueDecal, [0.29 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stem = markNamedPart(makeMesh(
            'showcase_stem',
            makeRoundedBox(0.14 * S, L.stemH + 0.04 * S, 0.14 * S, 0.026 * S, 2, 2.55),
            matMetal
        ));
        stem.position.set(0, L.plinthH + L.stemH * 0.5 - 0.01 * S, 0);
        animGroup.add(stem);

        const collarGeo = makeRoundedBox(0.23 * S, 0.036 * S, 0.22 * S, 0.014 * S, 2, roleProfile.smoothness);
        const collarBot = makeMesh('stem_collar_bot', collarGeo, matFrame);
        collarBot.position.set(0, L.plinthH + 0.014 * S, 0);
        const collarTop = makeMesh('stem_collar_top', collarGeo, matFrame);
        collarTop.position.set(0, L.plinthH + L.stemH - 0.022 * S, 0);
        animGroup.add(collarBot, collarTop);
        collarGeo.dispose();
    }

    // 2. Primary Squircle Housing & Recessed Front/Rear Sandwich
    const badgeOuter = markNamedPart(makeMesh(
        'brain_badge_frame',
        makeRoundedBox(L.badgeW, L.badgeH, L.badgeD, 0.11 * S, 3, 2.6),
        matFrame
    ));
    badgeOuter.position.set(0, L.badgeY, 0);
    animGroup.add(badgeOuter);

    const frontZ = L.badgeD * 0.5;
    const frontCavity = markNamedPart(makeMesh(
        'brain_front_cavity',
        makeRecessedPanel(L.badgeW * 0.80, L.badgeH * 0.80, 0.052 * S, 0.038 * S, 0.034 * S, 0.008 * S),
        matPlinth
    ));
    frontCavity.position.set(0, L.badgeY, frontZ - 0.016 * S);
    animGroup.add(frontCavity);

    const cavityBackZ = frontZ + 0.010 * S - 0.034 * S;

    // Corner hex bolts & side cooling rails
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`frame_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.badgeW * 0.42), L.badgeY + sy * (L.badgeH * 0.41), frontZ + 0.002 * S);
            animGroup.add(bolt);
        }
        const sideRail = makeMesh(
            `frame_side_rail_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.038 * S, L.badgeH * 0.48, 0.056 * S, 0.012 * S, 2, roleProfile.smoothness),
            matMetal
        );
        sideRail.position.set(sx * (L.badgeW * 0.5 + 0.012 * S), L.badgeY, 0);
        animGroup.add(sideRail);
    }
    boltGeo.dispose();

    // 3. Asymmetric Circuit Brain Hero Sculpture (Left = Organic Vinyl Lobes, Right = Digital PCB Circuit)
    const brainBaseZ = cavityBackZ + 0.022 * S;

    // 3A. Left Hemisphere (+X): 3 sculpted organic brain lobes + cortical gyri ridges
    const lobeUpper = markNamedPart(makeMesh(
        'brain_lobe_upper_l',
        makeSmoothBlob(0.115 * S, { wSeg: 14, hSeg: 12, amp: 0.010 * S, freq: 3.1, scaleX: 1.05, scaleY: 1.0, scaleZ: 0.58, seed: 11 }),
        matBrain
    ));
    lobeUpper.position.set(0.105 * S, L.badgeY + 0.115 * S, brainBaseZ + 0.014 * S);

    const lobeMid = makeMesh(
        'brain_lobe_mid_l',
        makeSmoothBlob(0.122 * S, { wSeg: 14, hSeg: 12, amp: 0.011 * S, freq: 2.9, scaleX: 1.12, scaleY: 0.96, scaleZ: 0.62, seed: 23 }),
        matBrain
    );
    lobeMid.position.set(0.132 * S, L.badgeY - 0.004 * S, brainBaseZ + 0.016 * S);

    const lobeLower = makeMesh(
        'brain_lobe_lower_l',
        makeSmoothBlob(0.098 * S, { wSeg: 14, hSeg: 12, amp: 0.009 * S, freq: 3.3, scaleX: 1.04, scaleY: 0.92, scaleZ: 0.56, seed: 37 }),
        matBrain
    );
    lobeLower.position.set(0.096 * S, L.badgeY - 0.125 * S, brainBaseZ + 0.012 * S);
    animGroup.add(lobeUpper, lobeMid, lobeLower);

    // Sculpted cortical folds on left hemisphere
    const gyrusPaths = [
        [[0.045 * S, L.badgeY + 0.165 * S, brainBaseZ + 0.056 * S], [0.115 * S, L.badgeY + 0.145 * S, brainBaseZ + 0.072 * S], [0.165 * S, L.badgeY + 0.085 * S, brainBaseZ + 0.064 * S]],
        [[0.052 * S, L.badgeY + 0.032 * S, brainBaseZ + 0.064 * S], [0.135 * S, L.badgeY + 0.018 * S, brainBaseZ + 0.082 * S], [0.195 * S, L.badgeY - 0.038 * S, brainBaseZ + 0.068 * S]],
        [[0.048 * S, L.badgeY - 0.082 * S, brainBaseZ + 0.058 * S], [0.118 * S, L.badgeY - 0.118 * S, brainBaseZ + 0.072 * S], [0.158 * S, L.badgeY - 0.155 * S, brainBaseZ + 0.054 * S]]
    ];
    for (let i = 0; i < gyrusPaths.length; i++) {
        const gyrus = makeMesh(
            `brain_gyrus_l_${i + 1}`,
            makeTaperedTube(gyrusPaths[i], [0.016 * S, 0.022 * S, 0.014 * S], 12, 8, { profile: 'round' }),
            matBrain
        );
        animGroup.add(gyrus);
    }

    // 3B. Central Corpus-Callosum Metallic Spine Bridge
    const brainBridge = markNamedPart(makeMesh(
        'brain_central_bridge',
        makeRoundedBox(0.046 * S, 0.34 * S, 0.068 * S, 0.014 * S, 2, 2.5),
        matMetal
    ));
    brainBridge.position.set(0, L.badgeY, brainBaseZ + 0.016 * S);
    animGroup.add(brainBridge);

    // 3C. Right Hemisphere (-X): Digital Silicon PCB Half-Brain + Bus Traces + Synapse Pads
    const rightBrainPts = [
        [-0.018 * S, 0.215 * S],
        [-0.105 * S, 0.205 * S],
        [-0.185 * S, 0.145 * S],
        [-0.225 * S, 0.048 * S],
        [-0.220 * S, -0.058 * S],
        [-0.175 * S, -0.152 * S],
        [-0.102 * S, -0.205 * S],
        [-0.018 * S, -0.195 * S]
    ];
    const pcbDie = markNamedPart(makeMesh(
        'brain_pcb_hemisphere_r',
        makeBeveledExtrude(rightBrainPts, 0.056 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.028 * S, bevelSegments: 3 }),
        matPcb
    ));
    pcbDie.position.set(0, L.badgeY, brainBaseZ + 0.018 * S);
    animGroup.add(pcbDie);

    const traceZ = brainBaseZ + 0.054 * S;
    const traceConfigs = [
        { pts: [[-0.022 * S, L.badgeY + 0.135 * S, traceZ], [-0.088 * S, L.badgeY + 0.135 * S, traceZ], [-0.128 * S, L.badgeY + 0.165 * S, traceZ]], node: [-0.128 * S, L.badgeY + 0.165 * S, traceZ + 0.004 * S] },
        { pts: [[-0.022 * S, L.badgeY + 0.052 * S, traceZ], [-0.112 * S, L.badgeY + 0.052 * S, traceZ], [-0.172 * S, L.badgeY + 0.072 * S, traceZ]], node: [-0.172 * S, L.badgeY + 0.072 * S, traceZ + 0.004 * S] },
        { pts: [[-0.022 * S, L.badgeY - 0.045 * S, traceZ], [-0.118 * S, L.badgeY - 0.045 * S, traceZ], [-0.175 * S, L.badgeY - 0.068 * S, traceZ]], node: [-0.175 * S, L.badgeY - 0.068 * S, traceZ + 0.004 * S] },
        { pts: [[-0.022 * S, L.badgeY - 0.125 * S, traceZ], [-0.085 * S, L.badgeY - 0.125 * S, traceZ], [-0.125 * S, L.badgeY - 0.158 * S, traceZ]], node: [-0.125 * S, L.badgeY - 0.158 * S, traceZ + 0.004 * S] }
    ];
    const synapseGeo = new THREE.SphereGeometry(L.rSynapse, 10, 8);
    for (let i = 0; i < traceConfigs.length; i++) {
        const cfg = traceConfigs[i];
        const trace = makeMesh(
            `circuit_trace_r_${i + 1}`,
            makeTaperedTube(cfg.pts, 0.011 * S, 10, 6, { profile: 'rect', normalHint: [0, 0, 1] }),
            matMetal
        );
        const pad = makeMesh(`synapse_node_r_${i + 1}`, synapseGeo, matGlow, false);
        pad.position.set(cfg.node[0], cfg.node[1], cfg.node[2]);
        animGroup.add(trace, pad);
    }
    synapseGeo.dispose();

    // 4. Central Neural Core Pivot & Protective Glass Lens
    const coreZ = brainBaseZ + 0.068 * S;
    const coreBezel = makeMesh(
        'neural_core_bezel',
        new THREE.TorusGeometry(0.086 * S, 0.015 * S, 8, 20),
        matMetal
    );
    coreBezel.position.set(0, L.badgeY, coreZ - 0.010 * S);
    animGroup.add(coreBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.badgeY, coreZ + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('neural_core_gem', coreGemGeo, matGlow, false));

    const lensGeo = new THREE.SphereGeometry(0.095 * S, 14, 10);
    lensGeo.scale(1.0, 1.0, 0.28);
    const coreLens = makeMesh('neural_core_lens', lensGeo, matGlass, false);
    coreLens.position.set(0, L.badgeY, coreZ + 0.042 * S);
    animGroup.add(coreLens);

    // 5. Rear Service Bay, Heatsink Fins & Spec Decal (Back 3/4 Polish)
    const rearZ = -L.badgeD * 0.5;
    const rearBay = markNamedPart(makeMesh(
        'rear_service_bay',
        makeRecessedPanel(L.badgeW * 0.66, L.badgeH * 0.62, 0.044 * S, 0.032 * S, 0.026 * S, 0.006 * S),
        matPlinth
    ));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.badgeY, rearZ + 0.014 * S);
    animGroup.add(rearBay);

    const finGeo = makeRoundedBox(0.026 * S, L.badgeH * 0.34, 0.024 * S, 0.006 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const fx = (-0.135 + i * 0.09) * S;
        const fin = makeMesh(`rear_heatsink_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(fx, L.badgeY + 0.055 * S, rearZ + 0.004 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearPlate = makeMesh(
        'rear_spec_plate',
        makeRoundedBox(0.32 * S, 0.11 * S, 0.022 * S, 0.008 * S, 2, 2.5),
        matMetal
    );
    rearPlate.position.set(0, L.badgeY - 0.125 * S, rearZ + 0.004 * S);
    animGroup.add(rearPlate);

    const matRearDecal = makeCanvasDecal('mat_brain_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6D7A8C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#DCE4EE';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP3D-NPU-09', w * 0.5, h * 0.38, w - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = '600 22px monospace';
        ctx2d.fillText('NEURAL BUS // 5V', w * 0.5, h * 0.72, w - 40);
    }, { width: 512, height: 180, transparent: false, roughness: 0.42 });
    mountSurfaceDecal('rear_spec_decal_face', rearPlate, matRearDecal, [0.28 * S, 0.088 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Optional Orbital Data Ring & Orbiting Synapse Nodes
    if (orbitNodeCount > 0) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.badgeY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringTiltGroup = new THREE.Group();
        ringTiltGroup.name = 'orbit_ring_tilt';
        ringTiltGroup.rotation.set(0.42, 0, 0.28);
        ringPivot.add(ringTiltGroup);

        const ringMesh = makeMesh(
            'neural_orbit_ring',
            new THREE.TorusGeometry(L.rOrbit, L.rOrbitTube, 10, 32),
            matMetal
        );
        ringTiltGroup.add(ringMesh);

        const orbitNodeGeo = new THREE.SphereGeometry(L.rOrbitNode, 10, 8);
        for (let i = 0; i < orbitNodeCount; i++) {
            const ang = (i / orbitNodeCount) * Math.PI * 2;
            const nodeMesh = makeMesh(`orbit_synapse_${i + 1}`, orbitNodeGeo, matGlow, false);
            nodeMesh.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0);
            ringTiltGroup.add(nodeMesh);
        }
        orbitNodeGeo.dispose();
    }

    // 7. Standard Sockets & Physics Collider
    addSocket('label_anchor', animGroup, [0, L.badgeY + L.badgeH * 0.5 + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, {
        name: 'col_circuit_brain_main', type: 'box', parentNode: animGroup, layer: 'prop'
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