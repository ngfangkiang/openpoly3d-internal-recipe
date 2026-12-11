// Asset: wireframe_vr_headset | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Wireframe VR headset hero showcase with parametric exo-cage ribs, smoked optical visor,
// twin internal Fresnel lenses, ergonomic halo strap, optional telemetry pedestal, and holo-rings.

export const meta = {
    id: 'wireframe_vr_headset',
    name: 'Wireframe VR Headset',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'tech_hero'],
    sceneTags: ['vr', 'headset', 'wireframe', 'cyber', 'showcase', 'optics', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_cyan', options: ['cyber_cyan', 'obsidian_amber', 'lunar_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        visorDepth: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        cageRibCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cyber Cyan Wireframe',
            values: { colorway: 'cyber_cyan', accentColor: '', visorDepth: 0.26, cageRibCount: 4, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Floating Visor',
            values: { colorway: 'lunar_white', accentColor: '', visorDepth: 0.20, cageRibCount: 2, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Exo-Cage Showcase',
            values: { colorway: 'obsidian_amber', accentColor: '', visorDepth: 0.34, cageRibCount: 6, hasPedestal: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Telemetry Pulse',
            values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', visorDepth: 0.28, cageRibCount: 5, hasPedestal: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Lunar Magenta Standalone',
            values: { colorway: 'lunar_white', accentColor: '#FF3B6B', visorDepth: 0.24, cageRibCount: 3, hasPedestal: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['holographic_vr_controller_pair', 'wireframe_spatial_node_hub', 'cyber_optics_calibration_stand', 'modular_haptic_glove_showcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_cyan', 'obsidian_amber', 'lunar_white'], 'cyber_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const visorDepth = clamp(options.visorDepth, 0.20, 0.34, 0.26);
    const cageRibCount = clampInt(options.cageRibCount, 2, 6, 4);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, visorDepth, cageRibCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        cyber_cyan: { chassis: '#2B3342', metal: '#8DA4C2', wire: '#B8C4D0', rubber: '#1F242D', glass: '#6BC5E8', glow: '#00E5FF' },
        obsidian_amber: { chassis: '#262326', metal: '#C49A52', wire: '#D4A24C', rubber: '#1D1B1E', glass: '#7FA8C4', glow: '#FF9E2C' },
        lunar_white: { chassis: '#E4EAF2', metal: '#5C6C80', wire: '#9CB0C9', rubber: '#2C333F', glass: '#8FD3F4', glow: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.76 * S,
        plinthH: 0.14 * S,
        plinthD: 0.60 * S,
        stemH: 0.26 * S,
        visorW: 0.56 * S,
        visorH: 0.29 * S,
        visorD: visorDepth * S,
        visorZ: 0.18 * S,
        headsetY: (hasPedestal ? 0.62 : 0.30) * S,
        haloHalfW: 0.315 * S,
        haloRearZ: -0.34 * S,
        rHinge: 0.058 * S,
        rLens: 0.068 * S,
        rCam: 0.024 * S,
        rWire: 0.011 * S,
        rNode: 0.017 * S,
        rOrbit: 0.54 * S
    });

    const matChassis = makeMat('mat_vr_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.38, metalness: 0.14, hdrClearcoat: 0.62, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_vr_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWire = makeMat('mat_vr_wire', 'secondary_trim', {
        color: pal.wire, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_vr_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_vr_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_vr_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vr_chassis) matByName.mat_vr_chassis.color.set(p.chassis);
        if (matByName.mat_vr_metal) matByName.mat_vr_metal.color.set(p.metal);
        if (matByName.mat_vr_wire) matByName.mat_vr_wire.color.set(p.wire);
        if (matByName.mat_vr_rubber) matByName.mat_vr_rubber.color.set(p.rubber);
        if (matByName.mat_vr_glass) matByName.mat_vr_glass.color.set(p.glass);
        if (matByName.mat_vr_glow) {
            matByName.mat_vr_glow.color.set(g);
            setDayEmissive(matByName.mat_vr_glow, g, 0.38);
            setNightEmissive(matByName.mat_vr_glow, g, 1.55);
        }
    });

    // ---- 1. Optional Showcase Pedestal, Telemetry Plaque & Display Cradle ----
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'vr_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6),
            matRubber
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthCap = makeMesh(
            'vr_plinth_cap',
            makeRoundedBox(L.plinthW * 0.88, 0.024 * S, L.plinthD * 0.86, 0.010 * S, 2, roleProfile.smoothness),
            matMetal
        );
        plinthCap.position.set(0, L.plinthH + 0.008 * S, 0);
        animGroup.add(plinthCap);

        const footGeo = makeRoundedBox(0.10 * S, 0.026 * S, 0.10 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`vr_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'vr_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.095 * S, 0.044 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_vr_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D131C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.strokeStyle = '#3B4C66';
            ctx2d.lineWidth = 2;
            for (let gx = 40; gx < w - 20; gx += 40) {
                ctx2d.beginPath(); ctx2d.moveTo(gx, 14); ctx2d.lineTo(gx, h - 14); ctx2d.stroke();
            }
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 4;
            ctx2d.beginPath(); ctx2d.arc(72, h * 0.5, 32, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.beginPath(); ctx2d.arc(118, h * 0.5, 32, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.fillStyle = '#E8F4FF';
            ctx2d.font = 'bold 34px monospace';
            ctx2d.fillText('VR-X1 WIREFRAME', 176, h * 0.44, w - 204);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 22px monospace';
            ctx2d.fillText('FOV 130  //  120HZ', 176, h * 0.76, w - 204);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('vr_plaque_screen', plaqueHousing, matPlaque, [0.285 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stemPts = [
            [0, L.plinthH + 0.012 * S, -0.02 * S],
            [0, L.plinthH + L.stemH * 0.55, 0.03 * S],
            [0, L.headsetY - L.visorH * 0.42, L.visorZ - 0.03 * S]
        ];
        const stem = markNamedPart(makeMesh(
            'vr_cradle_stem',
            makeTaperedTube(stemPts, [0.052 * S, 0.038 * S, 0.032 * S], 14, 10),
            matMetal
        ));
        animGroup.add(stem);

        const cradlePad = makeMesh(
            'vr_cradle_saddle',
            makeRoundedBox(0.18 * S, 0.032 * S, 0.12 * S, 0.010 * S, 2, 2.5),
            matChassis
        );
        cradlePad.position.set(0, L.headsetY - L.visorH * 0.48, L.visorZ - 0.02 * S);
        animGroup.add(cradlePad);
    }

    // ---- 2. VR Headset Core Visor Chassis & Optical Bays ----
    const visorFrontZ = L.visorZ + L.visorD * 0.5;
    const visorRearZ = L.visorZ - L.visorD * 0.5;

    const visorChassis = markNamedPart(makeMesh(
        'vr_visor_chassis',
        makeRoundedBox(L.visorW, L.visorH, L.visorD, 0.065 * S, 3, 2.6),
        matChassis
    ));
    visorChassis.position.set(0, L.headsetY, L.visorZ);
    animGroup.add(visorChassis);

    const frontBay = makeMesh(
        'vr_front_bay',
        makeRecessedPanel(L.visorW * 0.84, L.visorH * 0.76, 0.048 * S, 0.032 * S, 0.034 * S, 0.008 * S),
        matRubber
    );
    frontBay.position.set(0, L.headsetY, visorFrontZ - 0.012 * S);
    animGroup.add(frontBay);

    const rearBay = makeMesh(
        'vr_rear_optical_bay',
        makeRecessedPanel(L.visorW * 0.82, L.visorH * 0.74, 0.044 * S, 0.030 * S, 0.030 * S, 0.008 * S),
        matRubber
    );
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.headsetY, visorRearZ + 0.010 * S);
    animGroup.add(rearBay);

    const frontGlass = markNamedPart(makeMesh(
        'vr_front_glass',
        makeCurvedPatch(L.visorW * 0.82, L.visorH * 0.72, 0.014 * S, 0.42, 0.14, { segX: 16, segY: 8, oval: 0.35 }),
        matGlass,
        false
    ));
    frontGlass.position.set(0, L.headsetY, visorFrontZ + 0.022 * S);
    animGroup.add(frontGlass);

    // Ergonomic rear facial gasket loop (with nose-bridge dip at bottom)
    const gasketPts = [];
    const gasketSegs = 20;
    for (let i = 0; i < gasketSegs; i++) {
        const a = (i / gasketSegs) * Math.PI * 2;
        const gx = Math.cos(a) * (L.visorW * 0.43);
        let gy = Math.sin(a) * (L.visorH * 0.42);
        if (Math.sin(a) < -0.45) {
            const noseFactor = Math.max(0, 1 - Math.abs(Math.cos(a)) * 2.4);
            gy += noseFactor * 0.048 * S;
        }
        const gz = visorRearZ - 0.024 * S - (1 - Math.abs(Math.cos(a))) * 0.016 * S;
        gasketPts.push([gx, L.headsetY + gy, gz]);
    }
    const faceGasket = markNamedPart(makeMesh(
        'vr_face_gasket',
        makeTaperedTube(gasketPts, 0.026 * S, 24, 8, { closed: true }),
        matRubber
    ));
    animGroup.add(faceGasket);

    // Dual internal Fresnel lenses visible from back_34
    const lensGeo = makeLatheProfile([
        [0, 0],
        [L.rLens, 0],
        [L.rLens, 0.016 * S],
        [L.rLens * 0.86, 0.026 * S],
        [L.rLens * 0.45, 0.032 * S],
        [0, 0.034 * S]
    ], 16);
    const lensRingGeo = new THREE.TorusGeometry(L.rLens * 0.98, 0.008 * S, 6, 18);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lx = sx * (L.visorW * 0.21);
        const lens = makeMesh(`vr_lens_${tag}`, lensGeo, matGlass, false);
        lens.rotation.x = -Math.PI * 0.5;
        lens.position.set(lx, L.headsetY, visorRearZ - 0.004 * S);
        const bezel = makeMesh(`vr_lens_ring_${tag}`, lensRingGeo, matMetal);
        bezel.position.set(lx, L.headsetY, visorRearZ - 0.006 * S);
        animGroup.add(lens, bezel);
    }
    lensGeo.dispose();
    lensRingGeo.dispose();

    // ---- 3. Internal Glowing Wireframe Optical Core (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headsetY, visorFrontZ + 0.002 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh(
        'vr_core_emitter',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))),
        matGlow,
        false
    );
    corePivot.add(coreGem);

    const reticleGeo = new THREE.TorusGeometry(0.056 * S, 0.0065 * S, 6, 18);
    for (const sx of [-1, 1]) {
        const reticle = makeMesh(`vr_optical_reticle_${sx > 0 ? 'l' : 'r'}`, reticleGeo, matGlow, false);
        reticle.position.set(sx * (L.visorW * 0.22), 0, -0.004 * S);
        corePivot.add(reticle);
    }
    reticleGeo.dispose();

    // ---- 4. Signature 3D Wireframe Exo-Cage (Rails, Parametric Ribs & Node Vertices) ----
    const evalVisorWirePt = (uNorm, vNorm, extraZ) => {
        const x = uNorm * (L.visorW * 0.50);
        const y = L.headsetY + vNorm * (L.visorH * 0.48);
        const curveBack = (uNorm * uNorm) * 0.095 * S + (vNorm * vNorm) * 0.026 * S;
        const z = visorFrontZ + 0.044 * S + extraZ - curveBack;
        return [x, y, z];
    };

    // Horizontal wireframe rails (top, mid, bottom)
    const railBands = [
        { name: 'vr_wire_rail_top', v: 0.92, r: L.rWire * 1.05 },
        { name: 'vr_wire_rail_mid', v: 0.0, r: L.rWire * 0.85 },
        { name: 'vr_wire_rail_bot', v: -0.92, r: L.rWire * 1.05 }
    ];
    for (const band of railBands) {
        const pts = [];
        for (let i = 0; i <= 10; i++) {
            const u = -1 + (i / 10) * 2;
            pts.push(evalVisorWirePt(u, band.v, 0));
        }
        const rail = markNamedPart(makeMesh(band.name, makeTaperedTube(pts, band.r, 18, 8), matWire));
        animGroup.add(rail);
    }

    // Parametric vertical wireframe ribs + glowing/metallic intersection nodes
    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rNode, 0)));
    for (let i = 0; i < cageRibCount; i++) {
        const frac = cageRibCount === 1 ? 0 : -0.82 + (i / (cageRibCount - 1)) * 1.64;
        const ribPts = [
            [frac * (L.visorW * 0.44), L.headsetY + L.visorH * 0.46, L.visorZ - 0.02 * S],
            evalVisorWirePt(frac, 0.92, 0.005 * S),
            evalVisorWirePt(frac, 0.0, 0.005 * S),
            evalVisorWirePt(frac, -0.92, 0.005 * S),
            [frac * (L.visorW * 0.44), L.headsetY - L.visorH * 0.46, L.visorZ - 0.02 * S]
        ];
        const rib = makeMesh(`vr_wire_rib_${i + 1}`, makeTaperedTube(ribPts, L.rWire * 0.92, 16, 8), matWire);
        animGroup.add(rib);

        const midNode = makeMesh(`vr_wire_node_${i + 1}`, nodeGeo, (i === 0 || i === cageRibCount - 1) ? matGlow : matMetal);
        const np = evalVisorWirePt(frac, 0.0, 0.005 * S);
        midNode.position.set(np[0], np[1], np[2]);
        animGroup.add(midNode);
    }
    nodeGeo.dispose();

    // Flanking diagonal wireframe cross-bracing struts
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pTop = evalVisorWirePt(sx * 0.94, 0.88, 0.004 * S);
        const pHinge = [sx * (L.visorW * 0.50 + 0.015 * S), L.headsetY, L.visorZ - 0.02 * S];
        const pBot = evalVisorWirePt(sx * 0.94, -0.88, 0.004 * S);
        makeStrutBetween(`vr_wire_diag_top_${tag}`, pTop, pHinge, L.rWire * 0.90, matWire, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`vr_wire_diag_bot_${tag}`, pBot, pHinge, L.rWire * 0.90, matWire, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
    }

    // 4 Corner SLAM Tracking Cameras
    const camGeo = makeLatheProfile([
        [0, 0],
        [L.rCam, 0],
        [L.rCam * 0.95, 0.018 * S],
        [L.rCam * 0.72, 0.024 * S],
        [0, 0.024 * S]
    ], 12);
    const camLensGeo = new THREE.SphereGeometry(L.rCam * 0.55, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const cName = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
            const cp = evalVisorWirePt(sx * 0.84, sy * 0.78, -0.022 * S);
            const cam = makeMesh(`vr_slam_cam_${cName}`, camGeo, matMetal);
            cam.rotation.set(Math.PI * 0.5 - sy * 0.22, sx * 0.28, 0);
            cam.position.set(cp[0], cp[1], cp[2]);
            const cLens = makeMesh(`vr_slam_lens_${cName}`, camLensGeo, matGlass, false);
            cLens.position.set(cp[0] + sx * 0.004 * S, cp[1] + sy * 0.003 * S, cp[2] + 0.018 * S);
            animGroup.add(cam, cLens);
        }
    }
    camGeo.dispose();
    camLensGeo.dispose();

    // ---- 5. Side Hinges, Ergonomic Halo Strap, Top Crown Arch, Audio Pods & Rear Fit Dial ----
    const hingeGeo = makeLatheProfile([
        [0, 0],
        [L.rHinge, 0],
        [L.rHinge, 0.032 * S],
        [L.rHinge * 0.78, 0.044 * S],
        [0, 0.044 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hinge = markNamedPart(makeMesh(`vr_side_hinge_${tag}`, hingeGeo, matMetal));
        hinge.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        hinge.position.set(sx * (L.visorW * 0.48), L.headsetY, L.visorZ - 0.02 * S);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    // Rigid horizontal halo strap wrapping from +X hinge around -Z back to -X hinge
    const haloPts = [
        [L.visorW * 0.51, L.headsetY, L.visorZ - 0.02 * S],
        [L.haloHalfW, L.headsetY + 0.008 * S, 0.02 * S],
        [L.haloHalfW * 0.84, L.headsetY + 0.018 * S, L.haloRearZ * 0.65],
        [0, L.headsetY + 0.024 * S, L.haloRearZ],
        [-L.haloHalfW * 0.84, L.headsetY + 0.018 * S, L.haloRearZ * 0.65],
        [-L.haloHalfW, L.headsetY + 0.008 * S, 0.02 * S],
        [-L.visorW * 0.51, L.headsetY, L.visorZ - 0.02 * S]
    ];
    const haloStrap = markNamedPart(makeMesh(
        'vr_strap_halo',
        makeTaperedTube(haloPts, 0.024 * S, 24, 8, { profile: 'strap', aspect: 2.2, widthHint: [0, 1, 0] }),
        matChassis
    ));
    animGroup.add(haloStrap);

    // Top overhead crown arch + parallel wireframe spine rail
    const topArchPts = [
        [0, L.headsetY + L.visorH * 0.44, L.visorZ + 0.01 * S],
        [0, L.headsetY + L.visorH * 0.94, 0.02 * S],
        [0, L.headsetY + L.visorH * 0.82, L.haloRearZ * 0.62],
        [0, L.headsetY + 0.036 * S, L.haloRearZ + 0.01 * S]
    ];
    const topStrap = markNamedPart(makeMesh(
        'vr_strap_top',
        makeTaperedTube(topArchPts, 0.018 * S, 18, 8, { profile: 'strap', aspect: 2.4, widthHint: [1, 0, 0] }),
        matRubber
    ));
    animGroup.add(topStrap);

    const wireSpinePts = topArchPts.map(([x, y, z], idx) => [x, y + (idx === 0 || idx === 3 ? 0.008 * S : 0.032 * S), z]);
    const wireSpine = makeMesh('vr_wire_crown_spine', makeTaperedTube(wireSpinePts, L.rWire * 0.95, 18, 8), matWire);
    animGroup.add(wireSpine);

    // Side spatial audio pods
    const audioGeo = makeRoundedBox(0.034 * S, 0.088 * S, 0.088 * S, 0.014 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pod = markNamedPart(makeMesh(`vr_audio_pod_${tag}`, audioGeo, matChassis));
        pod.position.set(sx * (L.haloHalfW + 0.016 * S), L.headsetY - 0.056 * S, -0.02 * S);
        makeStrutBetween(
            `vr_audio_arm_${tag}`,
            [sx * L.haloHalfW, L.headsetY + 0.004 * S, -0.02 * S],
            [sx * (L.haloHalfW + 0.014 * S), L.headsetY - 0.045 * S, -0.02 * S],
            0.010 * S, matMetal, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
        );
        animGroup.add(pod);
    }
    audioGeo.dispose();

    // Rear occipital counterweight pad, knurled rotary fit dial & status LED bar (back_34 hero detail)
    const rearPad = markNamedPart(makeMesh(
        'vr_rear_pad',
        makeRoundedBox(0.24 * S, 0.13 * S, 0.058 * S, 0.022 * S, 3, 2.5),
        matRubber
    ));
    rearPad.position.set(0, L.headsetY + 0.022 * S, L.haloRearZ);
    animGroup.add(rearPad);

    const dialGeo = makeLatheProfile([
        [0, 0],
        [0.044 * S, 0],
        [0.044 * S, 0.022 * S],
        [0.036 * S, 0.030 * S],
        [0, 0.030 * S]
    ], 16);
    const fitDial = markNamedPart(makeMesh('vr_rear_fit_dial', dialGeo, matMetal));
    fitDial.rotation.x = -Math.PI * 0.5;
    fitDial.position.set(0, L.headsetY + 0.022 * S, L.haloRearZ - 0.022 * S);
    animGroup.add(fitDial);
    dialGeo.dispose();

    const rearLed = makeMesh('vr_rear_status_led', makeRoundedBox(0.095 * S, 0.014 * S, 0.012 * S, 0.005 * S, 2, 2.4), matGlow, false);
    rearLed.position.set(0, L.headsetY + 0.072 * S, L.haloRearZ - 0.028 * S);
    animGroup.add(rearLed);

    // ---- 6. Holographic Wireframe Calibration Orbit Rings (ring_1_pivot / ring_2_pivot) ----
    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.headsetY, -0.02 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
    }));
    const ring1Geo = new THREE.TorusGeometry(L.rOrbit, 0.0085 * S, 6, 32);
    const ring1Mesh = makeMesh('vr_holo_orbit_ring_1', ring1Geo, matWire);
    ring1Mesh.rotation.set(Math.PI * 0.44, 0, 0.16);
    ring1Pivot.add(ring1Mesh);
    ring1Geo.dispose();

    const tickGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * Math.PI * 2;
        const tick = makeMesh(`vr_orbit_tick_${k + 1}`, tickGeo, k % 2 === 0 ? matGlow : matMetal);
        const tx = Math.cos(ang) * L.rOrbit;
        const ty = Math.sin(ang) * L.rOrbit;
        tick.position.set(tx, ty, 0);
        ring1Mesh.add(tick);
    }
    tickGeo.dispose();

    if (cageRibCount >= 4) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.headsetY, -0.02 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Geo = new THREE.TorusGeometry(L.rOrbit * 0.86, 0.006 * S, 6, 28, Math.PI * 1.45);
        const ring2Mesh = makeMesh('vr_holo_orbit_ring_2', ring2Geo, matGlow, false);
        ring2Mesh.rotation.set(-Math.PI * 0.38, 0.25, -0.22);
        ring2Pivot.add(ring2Mesh);
        ring2Geo.dispose();
    }

    // ---- 7. Standard Showcase Socket, Collider & Finalization ----
    addSocket('label_anchor', animGroup, [0, L.headsetY + L.visorH * 0.94 + 0.18 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_vr_headset_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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