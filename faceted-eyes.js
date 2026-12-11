// Asset: faceted_eyes | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'faceted_eyes',
    name: 'Faceted Eyes',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'foldable_temples', 'flip_up_optics'],
    sceneTags: ['eyewear', 'goggles', 'faceted', 'wearable', 'face_wear', 'optics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_mantis', options: ['emerald_mantis', 'amber_clockwork', 'cyber_prism'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        lensScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasSideOptics: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Mantis Optics', values: { colorway: 'emerald_mantis', fitClearance: 1.0, lensScale: 1.0, hasSideOptics: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Minimal Lenses', values: { colorway: 'emerald_mantis', fitClearance: 0.9, lensScale: 0.85, hasSideOptics: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Clockwork Compound', values: { colorway: 'amber_clockwork', fitClearance: 1.15, lensScale: 1.25, hasSideOptics: true, openAmount: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cyber Prism Flip-Up', values: { colorway: 'cyber_prism', fitClearance: 1.0, lensScale: 1.1, hasSideOptics: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clockwork Raised Visor', values: { colorway: 'amber_clockwork', fitClearance: 1.05, lensScale: 1.15, hasSideOptics: false, openAmount: 0.8, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chitin_mantis_helm', 'alchemist_brass_goggles', 'cyber_optic_monocle', 'prism_sensor_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_mantis', 'amber_clockwork', 'cyber_prism'], 'emerald_mantis');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const lensScale = clamp(options.lensScale, 0.85, 1.25, 1.0);
    const hasSideOptics = options.hasSideOptics !== undefined ? Boolean(options.hasSideOptics) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, lensScale, hasSideOptics, openAmount, nightMode, scale: S });

    const PALETTES = {
        emerald_mantis: { metal: '#D4A24C', trim: '#2E403B', leather: '#5A3A22', rubber: '#2E333B', gem: '#2EE59D', glass: '#8FF4D8', accent: '#00E5FF' },
        amber_clockwork: { metal: '#D4A24C', trim: '#4A3628', leather: '#6E4726', rubber: '#332C28', gem: '#FF9E2C', glass: '#FFE0A3', accent: '#FFB84D' },
        cyber_prism: { metal: '#B8C4D0', trim: '#2A3242', leather: '#3A414A', rubber: '#232830', gem: '#FF3B6B', glass: '#8FD3F4', accent: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_mantis;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const bridgeZ = (clr.bridgeZ !== undefined ? clr.bridgeZ : 0.022) * S;
    const templeHalfW = Math.max(0.145 * S, (clr.templeHalfW !== undefined ? clr.templeHalfW : 0.168) * S);
    const templeLen = Math.max(0.20 * S, (clr.templeLen !== undefined ? clr.templeLen : 0.24) * S);
    const rLens = 0.056 * S * lensScale;
    const eyeSpanX = Math.max(rLens * 1.18 + 0.012 * S, 0.076 * S);
    const browY = rLens * 0.92 + 0.016 * S;
    const templeY = browY * 0.42;
    const templeHingeZ = bridgeZ - 0.014 * S;

    const L = strictLayout({
        S, bridgeZ, templeHalfW, templeLen, rLens, eyeSpanX, browY, templeY, templeHingeZ,
        rBezelOuter: rLens * 1.24,
        rBezelInner: rLens * 0.88,
        bezelDepth: 0.030 * S,
        browW: templeHalfW * 2.02,
        browH: 0.028 * S,
        browD: 0.032 * S,
        rRivet: 0.0055 * S,
        rPod: 0.022 * S * lensScale
    });

    const matMetal = makeMat('mat_frame_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matTrim = makeMat('mat_frame_trim', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.62 });
    const matLeather = makeMat('mat_leather_pad', 'primary_surface', { color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matGem = makeMat('mat_faceted_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.14, metalness: 0.22,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.20, nightEmissive: pal.gem, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.14,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matBrowDecal = makeCanvasDecal('mat_brow_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.moveTo(42, h * 0.5);
        ctx.lineTo(58, h * 0.32);
        ctx.lineTo(74, h * 0.5);
        ctx.lineTo(58, h * 0.68);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OMMA-V8', w * 0.58, h * 0.52, w * 0.64);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_mantis;
        if (matByName.mat_frame_metal) matByName.mat_frame_metal.color.set(p.metal);
        if (matByName.mat_frame_trim) matByName.mat_frame_trim.color.set(p.trim);
        if (matByName.mat_leather_pad) matByName.mat_leather_pad.color.set(p.leather);
        if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
        if (matByName.mat_lens_glass) matByName.mat_lens_glass.color.set(p.glass);
        if (matByName.mat_faceted_gem) {
            matByName.mat_faceted_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_faceted_gem, p.gem, 0.20);
            setNightEmissive(matByName.mat_faceted_gem, p.gem, 1.35);
        }
    });

    const makePoly = (sides, radius, cw = false) => {
        const pts = [];
        for (let i = 0; i < sides; i++) {
            const idx = cw ? (sides - 1 - i) : i;
            const ang = (idx / sides) * Math.PI * 2 + Math.PI / sides;
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        return pts;
    };

    // 1. Stationary Chassis: Nose Bridge, Brow Bar & Rear Cushion
    const noseBridge = markNamedPart(makeMesh('nose_bridge_bar', makeRoundedBox(0.056 * S, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.4), matMetal));
    noseBridge.position.set(0, 0.008 * S, L.bridgeZ);
    animGroup.add(noseBridge);

    const browBar = markNamedPart(makeMesh('brow_bar', makeRoundedBox(L.browW, L.browH, L.browD, 0.008 * S, 2, 2.4), matTrim));
    browBar.position.set(0, L.browY, L.bridgeZ - 0.004 * S);
    animGroup.add(browBar);

    const browPad = makeMesh('brow_pad_rear', makeRoundedBox(L.browW * 0.86, L.browH * 0.88, 0.018 * S, 0.006 * S, 2, 2.5), matLeather);
    browPad.position.set(0, L.browY - 0.002 * S, L.bridgeZ - L.browD * 0.5 - 0.005 * S);
    animGroup.add(browPad);

    const browCrest = markNamedPart(makeMesh('brow_crest', makeRoundedBox(0.068 * S, 0.026 * S, 0.020 * S, 0.006 * S, 2, 2.4), matMetal));
    browCrest.position.set(0, L.browY + L.browH * 0.42, L.bridgeZ + 0.006 * S);
    animGroup.add(browCrest);

    mountSurfaceDecal('brow_serial_decal', browCrest, matBrowDecal, [0.054 * S, 0.020 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const nosePad = makeMesh(`nose_pad_${tag}`, makeRoundedBox(0.016 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.5), matRubber);
        nosePad.position.set(sgn * 0.018 * S, -0.010 * S, L.bridgeZ - 0.010 * S);
        nosePad.rotation.z = sgn * 0.24;
        animGroup.add(nosePad);

        const trunnion = makeMesh(`brow_trunnion_${tag}`, makeRoundedBox(0.022 * S, 0.026 * S, 0.026 * S, 0.006 * S, 2, 2.4), matMetal);
        trunnion.position.set(sgn * (L.eyeSpanX * 0.62), L.browY, L.bridgeZ + 0.010 * S);
        animGroup.add(trunnion);

        const hingeBlock = makeMesh(`temple_hinge_block_${tag}`, makeRoundedBox(0.026 * S, 0.032 * S, 0.030 * S, 0.006 * S, 2, 2.4), matMetal);
        hingeBlock.position.set(sgn * (L.templeHalfW - 0.006 * S), L.templeY, L.templeHingeZ + 0.006 * S);
        animGroup.add(hingeBlock);

        const rivet = makeMesh(`brow_rivet_${tag}`, makeFaceted(new THREE.OctahedronGeometry(L.rRivet, 0)), matMetal);
        rivet.position.set(sgn * (L.templeHalfW * 0.78), L.browY, L.bridgeZ + L.browD * 0.5 - 0.002 * S);
        animGroup.add(rivet);
    }

    // 2. Flip-Up Faceted Eyes Assembly (Zeroed Rest Pose + openAmount Offset Sink)
    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.browY, L.bridgeZ + 0.010 * S], {
        role: 'visor_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', { rot: [-openAmount * 1.48, 0, 0] });

    const eyeRelY = -L.browY;
    const eyeRelZ = 0.016 * S;

    const frameCrossbar = markNamedPart(makeMesh('frame_crossbar', makeRoundedBox(L.eyeSpanX * 2.0, 0.020 * S, 0.018 * S, 0.005 * S, 2, 2.4), matMetal));
    frameCrossbar.position.set(0, 0, 0.008 * S);
    frameFlipOffset.add(frameCrossbar);

    const bezelGeo = makeBeveledExtrude(makePoly(8, L.rBezelOuter, false), L.bezelDepth, 0.005 * S, {
        axis: 'z', holes: [makePoly(8, L.rBezelInner, true)], cornerRadius: 0.004 * S, bevelSegments: 2
    });
    const innerRingGeo = makeBeveledExtrude(makePoly(8, L.rBezelInner * 1.03, false), L.bezelDepth * 0.55, 0.003 * S, {
        axis: 'z', holes: [makePoly(8, L.rBezelInner * 0.88, true)], cornerRadius: 0.002 * S, bevelSegments: 2
    });
    const coreEyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rLens * 0.88, 1)), 0.22, 0.45);
    const shellEyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rLens * 0.99, 1)), 0.16, 0.50);
    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLens * 0.14, 0)), 0.20, 0.45);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const cx = sgn * L.eyeSpanX;

        const strut = makeStrutBetween(`lens_hanger_${tag}`, [sgn * (L.eyeSpanX * 0.62), 0, 0], [cx, eyeRelY + L.rBezelOuter * 0.78, eyeRelZ], 0.008 * S, matMetal, { embed: 0.008 * S, parent: frameFlipOffset });
        markNamedPart(strut);

        const bezel = markNamedPart(makeMesh(`lens_bezel_${tag}`, bezelGeo, matTrim));
        bezel.position.set(cx, eyeRelY, eyeRelZ);
        frameFlipOffset.add(bezel);

        const innerRing = makeMesh(`lens_inner_ring_${tag}`, innerRingGeo, matMetal);
        innerRing.position.set(cx, eyeRelY, eyeRelZ + 0.008 * S);
        frameFlipOffset.add(innerRing);

        const eyeCore = markNamedPart(makeMesh(`faceted_eye_core_${tag}`, coreEyeGeo, matGem));
        eyeCore.position.set(cx, eyeRelY, eyeRelZ + 0.006 * S);
        eyeCore.scale.set(1.0, 0.94, 0.62);
        frameFlipOffset.add(eyeCore);

        const eyeShell = markNamedPart(makeMesh(`faceted_eye_shell_${tag}`, shellEyeGeo, matGlass, false));
        eyeShell.position.set(cx, eyeRelY, eyeRelZ + 0.012 * S);
        eyeShell.scale.set(1.0, 0.95, 0.68);
        frameFlipOffset.add(eyeShell);

        const dialKnob = makeMesh(`lens_dial_${tag}`, makeRoundedBox(0.014 * S, 0.022 * S, 0.022 * S, 0.005 * S, 2, 2.3), matRubber);
        dialKnob.position.set(cx + sgn * (L.rBezelOuter + 0.003 * S), eyeRelY, eyeRelZ + 0.004 * S);
        frameFlipOffset.add(dialKnob);

        for (let p = 0; p < 6; p++) {
            const ang = (p / 6) * Math.PI * 2 + Math.PI / 6;
            const pip = makeMesh(`facet_pip_${tag}_${p}`, pipGeo, matMetal);
            pip.position.set(
                cx + Math.cos(ang) * L.rBezelOuter * 0.88,
                eyeRelY + Math.sin(ang) * L.rBezelOuter * 0.88,
                eyeRelZ + L.bezelDepth * 0.45
            );
            frameFlipOffset.add(pip);
        }
    }

    // Center Bridge Energy Core Crystal
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', frameFlipOffset, [0, eyeRelY + 0.014 * S, eyeRelZ + 0.018 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreBezel = makeMesh('core_gem_bezel', makeRoundedBox(0.028 * S, 0.028 * S, 0.014 * S, 0.006 * S, 2, 2.4), matMetal);
    coreBezel.position.set(0, 0, -0.006 * S);
    const coreCrystal = markNamedPart(makeMesh('core_gem_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.22, 0.45), matGem, false));
    corePivot.add(coreBezel, coreCrystal);

    // Optional Side Compound Optics + Asymmetric Right Rangefinder Scope
    if (hasSideOptics) {
        const sideLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rPod, 0)), 0.20, 0.45);
        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const px = sgn * (L.eyeSpanX + L.rBezelOuter + L.rPod * 0.48);
            const py = eyeRelY + L.rLens * 0.34;
            const pz = eyeRelZ - 0.004 * S;

            const collar = makeMesh(`side_pod_collar_${tag}`, makeRoundedBox(L.rPod * 1.45, L.rPod * 1.45, 0.022 * S, 0.006 * S, 2, 2.4), matMetal);
            collar.position.set(px, py, pz);
            collar.rotation.y = sgn * 0.38;
            const podLens = markNamedPart(makeMesh(`side_pod_lens_${tag}`, sideLensGeo, matGem));
            podLens.position.set(px + sgn * 0.006 * S, py, pz + 0.010 * S);
            podLens.scale.set(0.95, 0.95, 0.72);
            frameFlipOffset.add(collar, podLens);
        }

        // Hero Asymmetry: Right-side micro optical rangefinder scope
        const scopeBaseX = -(L.eyeSpanX + L.rBezelOuter * 0.65);
        const scopeBaseY = eyeRelY + L.rBezelOuter * 0.88;
        const scopeMount = makeMesh('scope_mount_r', makeRoundedBox(0.020 * S, 0.024 * S, 0.024 * S, 0.005 * S, 2, 2.4), matMetal);
        scopeMount.position.set(scopeBaseX, scopeBaseY, eyeRelZ);
        const scopeBarrel = markNamedPart(makeMesh('scope_barrel_r', makeTaperedTube([[0, 0, -0.020 * S], [0, 0, 0.036 * S]], [0.011 * S, 0.014 * S], 10, 8), matTrim));
        scopeBarrel.position.set(scopeBaseX, scopeBaseY + 0.012 * S, eyeRelZ + 0.006 * S);
        const scopeLens = makeMesh('scope_lens_r', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)), 0.20, 0.45), matGem, false);
        scopeLens.position.set(scopeBaseX, scopeBaseY + 0.012 * S, eyeRelZ + 0.040 * S);
        scopeLens.scale.set(1.0, 1.0, 0.55);
        frameFlipOffset.add(scopeMount, scopeBarrel, scopeLens);
    }

    // 3. Foldable Articulated Temple Arms (+X = Left folds +Y, -X = Right folds -Y)
    const templeOffsets = {};
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const templePivot = markNamedPart(mountPivotAtLocal(`temple_${tag}_pivot`, animGroup, [sgn * L.templeHalfW, L.templeY, L.templeHingeZ], {
            role: 'temple_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: idx === 0 ? { y: [0, 90] } : { y: [-90, 0] }
        }));
        const templeOffset = makeOffsetGroup(templePivot, `temple_${tag}_offset`, { rot: [0, 0, 0] });
        templeOffsets[tag] = templeOffset;

        const armPts = [
            [0, 0, 0.006 * S],
            [sgn * 0.004 * S, 0.004 * S, -L.templeLen * 0.48],
            [sgn * 0.002 * S, 0.002 * S, -L.templeLen * 0.80],
            [-sgn * 0.006 * S, -0.036 * S, -L.templeLen]
        ];
        const armMesh = markNamedPart(makeMesh(`temple_arm_${tag}`, makeTaperedTube(armPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.008 * S], 14, 8, { profile: 'strap', aspect: 1.55 }), matTrim));
        const sleevePts = [
            [sgn * 0.003 * S, 0.003 * S, -L.templeLen * 0.68],
            [sgn * 0.001 * S, -0.004 * S, -L.templeLen * 0.84],
            [-sgn * 0.007 * S, -0.040 * S, -L.templeLen - 0.004 * S]
        ];
        const sleeveMesh = makeMesh(`temple_sleeve_${tag}`, makeTaperedTube(sleevePts, [0.011 * S, 0.012 * S, 0.010 * S], 10, 8), matLeather);
        const knuckle = makeMesh(`temple_knuckle_${tag}`, makeRoundedBox(0.018 * S, 0.024 * S, 0.026 * S, 0.005 * S, 2, 2.4), matMetal);
        knuckle.position.set(0, 0, -0.006 * S);
        const hingeRivet = makeMesh(`temple_rivet_${tag}`, makeFaceted(new THREE.OctahedronGeometry(L.rRivet, 0)), matMetal);
        hingeRivet.position.set(sgn * 0.010 * S, 0, -0.006 * S);

        templeOffset.add(armMesh, sleeveMesh, knuckle, hingeRivet);
    }

    // 4. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addCollider({
        name: 'col_front_frame', type: 'box', parentNode: frameFlipOffset,
        center: [0, eyeRelY, eyeRelZ + 0.012 * S],
        halfExtents: [L.eyeSpanX + L.rBezelOuter, L.rBezelOuter * 1.05, 0.042 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_temple_l', type: 'box', parentNode: templeOffsets.l,
        center: [0, -0.010 * S, -L.templeLen * 0.5],
        halfExtents: [0.016 * S, 0.026 * S, L.templeLen * 0.52],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_temple_r', type: 'box', parentNode: templeOffsets.r,
        center: [0, -0.010 * S, -L.templeLen * 0.5],
        halfExtents: [0.016 * S, 0.026 * S, L.templeLen * 0.52],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}