// Asset: giant_magnifying_glass | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'giant_magnifying_glass',
    name: 'Giant Magnifying Glass',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.70, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'search_icon', 'inspection_lens'],
    sceneTags: ['ui', 'icon', 'search', 'magnifying_glass', 'showcase', 'detective', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_brass', options: ['classic_brass', 'saas_cobalt', 'lab_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lensRadius: { type: 'number', group: 'proportion', default: 0.42, min: 0.36, max: 0.48, step: 0.03 },
        hasScanRing: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Brass Search',
            values: { colorway: 'classic_brass', accentColor: '', lensRadius: 0.42, hasScanRing: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Titanium Lens',
            values: { colorway: 'lab_titanium', accentColor: '', lensRadius: 0.36, hasScanRing: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Detective Lens',
            values: { colorway: 'classic_brass', accentColor: '#FF9E2C', lensRadius: 0.48, hasScanRing: true, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Scan Telemetry',
            values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', lensRadius: 0.45, hasScanRing: true, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'SaaS Cobalt Search Icon',
            values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', lensRadius: 0.42, hasScanRing: true, hasPedestal: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['giant_compass_rose', 'floating_search_bar_3d', 'detective_clue_board', 'holographic_globe_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_brass', 'saas_cobalt', 'lab_titanium'], 'classic_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lensRadius = clamp(options.lensRadius, 0.36, 0.48, 0.42);
    const hasScanRing = options.hasScanRing !== undefined ? Boolean(options.hasScanRing) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, lensRadius, hasScanRing, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        classic_brass: { metal: '#D4A24C', trim: '#3A414A', handle: '#6E4726', plinth: '#2A2D36', glass: '#A8E4FF', glow: '#FF9E2C' },
        saas_cobalt: { metal: '#2F6FD6', trim: '#DCE4EC', handle: '#2B3342', plinth: '#252A34', glass: '#8FD3F4', glow: '#00E5FF' },
        lab_titanium: { metal: '#B8C4D0', trim: '#3A414A', handle: '#464E59', plinth: '#262E36', glass: '#C2F0FC', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const tiltRad = -0.40;
    const sinT = Math.sin(-tiltRad);
    const cosT = Math.cos(-tiltRad);
    const plinthHVal = hasPedestal ? 0.14 * S : 0.08 * S;
    const baseTopYVal = hasPedestal ? plinthHVal + 0.028 * S : plinthHVal;
    const pommelXVal = -0.22 * S;
    const pommelYVal = baseTopYVal + 0.042 * S;
    const handleLenVal = 0.42 * S;
    const ferruleLenVal = 0.105 * S;
    const rLensVal = lensRadius * S;
    const rRimTubeVal = 0.062 * S;
    const rRimOuterVal = rLensVal + rRimTubeVal;
    const lensLocalYVal = handleLenVal + ferruleLenVal + rLensVal;
    const lensWorldXVal = pommelXVal + lensLocalYVal * sinT;
    const lensWorldYVal = pommelYVal + lensLocalYVal * cosT;

    const L = strictLayout({
        S,
        tiltRad,
        sinT,
        cosT,
        plinthW: 0.84 * S,
        plinthH: plinthHVal,
        plinthD: 0.56 * S,
        baseTopY: baseTopYVal,
        pommelX: pommelXVal,
        pommelY: pommelYVal,
        handleLen: handleLenVal,
        ferruleLen: ferruleLenVal,
        rHandle: 0.068 * S,
        rLens: rLensVal,
        rRimTube: rRimTubeVal,
        rRimOuter: rRimOuterVal,
        lensLocalY: lensLocalYVal,
        lensWorldX: lensWorldXVal,
        lensWorldY: lensWorldYVal,
        rScanRing: rRimOuterVal + 0.11 * S
    });

    const matMetal = makeMat('mat_mag_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_mag_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.42, hdrMetalness: 0.72
    });
    const matHandle = makeMat('mat_mag_handle', 'wood_natural', {
        color: pal.handle, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matPlinth = makeMat('mat_mag_plinth', 'primary_surface', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mag_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mag_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mag_metal) matByName.mat_mag_metal.color.set(p.metal);
        if (matByName.mat_mag_trim) matByName.mat_mag_trim.color.set(p.trim);
        if (matByName.mat_mag_handle) matByName.mat_mag_handle.color.set(p.handle);
        if (matByName.mat_mag_plinth) matByName.mat_mag_plinth.color.set(p.plinth);
        if (matByName.mat_mag_glass) matByName.mat_mag_glass.color.set(p.glass);
        if (matByName.mat_mag_glow) {
            matByName.mat_mag_glow.color.set(g);
            setDayEmissive(matByName.mat_mag_glow, g, 0.38);
            setNightEmissive(matByName.mat_mag_glow, g, 1.55);
        }
    });

    // ---- 1. Showcase Pedestal or Sculpted Cradle Base ----
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('magnifier_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const topDeck = makeMesh('magnifier_plinth_deck', makeRoundedBox(L.plinthW - 0.06 * S, 0.032 * S, L.plinthD - 0.06 * S, 0.014 * S, 2, 2.55), matMetal);
        topDeck.position.set(0, L.plinthH + 0.012 * S, 0);
        animGroup.add(topDeck);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh('magnifier_plaque_bezel', makeRoundedBox(0.36 * S, 0.088 * S, 0.040 * S, 0.011 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_mag_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121721';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.beginPath();
            ctx2d.arc(62, h * 0.48, 26, 0, Math.PI * 2);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(81, h * 0.48 + 19);
            ctx2d.lineTo(100, h * 0.48 + 38);
            ctx2d.stroke();
            ctx2d.fillStyle = '#F5F8FC';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('OPTIC 10X', 124, h * 0.42, w - 148);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(124, h * 0.68, w * 0.46, 12);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('magnifier_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearVent = makeMesh('magnifier_plinth_rear_plate', makeRecessedPanel(0.42 * S, 0.078 * S, 0.036 * S, 0.018 * S, 0.018 * S, 0.005 * S), matTrim);
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.010 * S);
        animGroup.add(rearVent);
    } else {
        const discGeo = makeLatheProfile([
            [0, 0], [0.30 * S, 0], [0.32 * S, 0.022 * S], [0.28 * S, 0.052 * S],
            [0.24 * S, 0.072 * S], [0.22 * S, L.plinthH], [0, L.plinthH]
        ], 24);
        const cradleDisc = markNamedPart(makeMesh('magnifier_cradle_base', discGeo, matPlinth));
        cradleDisc.position.set(-0.04 * S, 0, 0);
        animGroup.add(cradleDisc);

        const discTrim = makeMesh('magnifier_cradle_trim', new THREE.TorusGeometry(0.275 * S, 0.014 * S, 8, 28), matMetal);
        discTrim.rotation.x = Math.PI * 0.5;
        discTrim.position.set(-0.04 * S, 0.056 * S, 0);
        animGroup.add(discTrim);
    }

    // ---- 2. Pommel Cradle Cup & Rim Support Yoke ----
    const cupGeo = makeLatheProfile([
        [0, -0.045 * S], [0.062 * S, -0.045 * S], [0.088 * S, 0.005 * S],
        [0.098 * S, 0.068 * S], [0.082 * S, 0.078 * S], [0.072 * S, 0.052 * S], [0, 0.030 * S]
    ], 18);
    const pommelCup = markNamedPart(makeMesh('magnifier_pommel_cup', cupGeo, matMetal));
    pommelCup.position.set(L.pommelX, L.pommelY, 0);
    pommelCup.rotation.set(0, 0, L.tiltRad);
    animGroup.add(pommelCup);

    const cupPedestalCollar = makeMesh('magnifier_cup_collar', makeRoundedBox(0.16 * S, 0.055 * S, 0.16 * S, 0.014 * S, 2, 2.5), matTrim);
    cupPedestalCollar.position.set(L.pommelX, L.baseTopY + 0.018 * S, 0);
    animGroup.add(cupPedestalCollar);

    const yokeAnchorX = L.lensWorldX + 0.06 * S;
    const yokeAnchorY = L.lensWorldY - L.rRimOuter + 0.025 * S;
    const strutBaseX = hasPedestal ? 0.24 * S : 0.12 * S;
    makeStrutBetween(
        'magnifier_support_strut',
        [strutBaseX, L.baseTopY - 0.01 * S, 0],
        [yokeAnchorX, yokeAnchorY, 0],
        [0.028 * S, 0.022 * S],
        matMetal,
        { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );

    const strutBaseFoot = makeMesh('magnifier_strut_foot', makeRoundedBox(0.11 * S, 0.036 * S, 0.11 * S, 0.010 * S, 2, 2.5), matTrim);
    strutBaseFoot.position.set(strutBaseX, L.baseTopY + 0.012 * S, 0);
    animGroup.add(strutBaseFoot);

    const yokeCradle = makeMesh('magnifier_rim_yoke', makeRoundedBox(0.11 * S, 0.052 * S, 0.145 * S, 0.014 * S, 2, 2.5), matTrim);
    yokeCradle.position.set(yokeAnchorX, yokeAnchorY, 0);
    yokeCradle.rotation.set(0, 0, 0.14);
    animGroup.add(yokeCradle);

    // ---- 3. Magnifying Glass Assembly (Static Cant Sunk into Offset Group) ----
    const glassOffset = makeOffsetGroup(animGroup, 'magnifier_pose_offset', {
        rot: [0, 0, L.tiltRad],
        pos: [L.pommelX, L.pommelY, 0]
    });

    const pommelGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0.008 * S], [0.072 * S, 0.038 * S],
        [0.076 * S, 0.068 * S], [0.064 * S, 0.088 * S], [0, 0.088 * S]
    ], 18);
    const pommelCap = markNamedPart(makeMesh('magnifier_pommel_cap', pommelGeo, matMetal));
    glassOffset.add(pommelCap);

    const handleGeo = makeLatheProfile([
        [0, 0.076 * S], [0.058 * S, 0.082 * S], [0.066 * S, 0.15 * S],
        [L.rHandle, 0.24 * S], [0.064 * S, 0.34 * S], [0.054 * S, L.handleLen], [0, L.handleLen]
    ], 20);
    const handleMesh = markNamedPart(makeMesh('magnifier_handle', handleGeo, matHandle));
    glassOffset.add(handleMesh);

    const gripRingGeo = new THREE.TorusGeometry(0.067 * S, 0.011 * S, 8, 22);
    for (const [idx, frac] of [0.24, 0.56, 0.84].entries()) {
        const ring = makeMesh(`magnifier_grip_ring_${idx + 1}`, gripRingGeo, matMetal);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, 0.08 * S + (L.handleLen - 0.10 * S) * frac, 0);
        glassOffset.add(ring);
    }
    gripRingGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const sz of [-1, 1]) {
        for (const [idx, ry] of [0.18, 0.31].entries()) {
            const rivet = makeMesh(`magnifier_handle_rivet_${sz > 0 ? 'f' : 'b'}_${idx + 1}`, rivetGeo, matMetal);
            rivet.position.set(0, ry * S, sz * (L.rHandle - 0.003 * S));
            glassOffset.add(rivet);
        }
    }

    const ferruleGeo = makeLatheProfile([
        [0, L.handleLen - 0.015 * S], [0.066 * S, L.handleLen - 0.010 * S],
        [0.076 * S, L.handleLen + 0.018 * S], [0.058 * S, L.handleLen + 0.048 * S],
        [0.068 * S, L.handleLen + 0.082 * S], [0.084 * S, L.handleLen + L.ferruleLen + 0.015 * S],
        [0, L.handleLen + L.ferruleLen + 0.015 * S]
    ], 18);
    const ferruleMesh = markNamedPart(makeMesh('magnifier_ferrule', ferruleGeo, matMetal));
    glassOffset.add(ferruleMesh);

    const hexNutGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.078 * S, 0.078 * S, 0.036 * S, 6)));
    const hexNut = makeMesh('magnifier_lock_nut', hexNutGeo, matTrim);
    hexNut.position.set(0, L.handleLen + 0.046 * S, 0);
    glassOffset.add(hexNut);

    for (const sx of [-1, 1]) {
        const screw = makeMesh(`magnifier_ferrule_screw_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
        screw.position.set(sx * 0.074 * S, L.handleLen + 0.046 * S, 0);
        glassOffset.add(screw);
    }

    // ---- 4. Sculpted Giant Lens Bezel & Double-Convex Optical Glass ----
    const rimMain = markNamedPart(makeMesh(
        'magnifier_bezel_main',
        new THREE.TorusGeometry(L.rLens + 0.032 * S, L.rRimTube, 16, 36),
        matMetal
    ));
    rimMain.position.set(0, L.lensLocalY, 0);
    glassOffset.add(rimMain);

    const outerFlange = makeMesh(
        'magnifier_bezel_flange',
        new THREE.TorusGeometry(L.rLens + 0.066 * S, 0.022 * S, 10, 36),
        matTrim
    );
    outerFlange.position.set(0, L.lensLocalY, 0);
    glassOffset.add(outerFlange);

    const innerStepGeo = new THREE.TorusGeometry(L.rLens - 0.008 * S, 0.018 * S, 10, 32);
    for (const sz of [-1, 1]) {
        const stepRing = makeMesh(`magnifier_inner_retainer_${sz > 0 ? 'f' : 'b'}`, innerStepGeo, matTrim);
        stepRing.position.set(0, L.lensLocalY, sz * 0.034 * S);
        glassOffset.add(stepRing);
    }
    innerStepGeo.dispose();

    const lugGeo = makeRoundedBox(0.056 * S, 0.074 * S, 0.148 * S, 0.012 * S, 2, 2.5);
    const cardinalAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    for (const [idx, ang] of cardinalAngles.entries()) {
        const cx = Math.cos(ang) * (L.rLens + 0.058 * S);
        const cy = L.lensLocalY + Math.sin(ang) * (L.rLens + 0.058 * S);
        const lug = makeMesh(`magnifier_bezel_lug_${idx + 1}`, lugGeo, matTrim);
        lug.position.set(cx, cy, 0);
        lug.rotation.set(0, 0, ang - Math.PI * 0.5);
        glassOffset.add(lug);

        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`magnifier_lug_bolt_${idx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            bolt.position.set(cx, cy, sz * 0.076 * S);
            glassOffset.add(bolt);
        }
    }
    lugGeo.dispose();
    rivetGeo.dispose();

    const tickGeo = makeRoundedBox(0.012 * S, 0.036 * S, 0.018 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const tick = makeMesh(`magnifier_reticle_tick_${i + 1}`, tickGeo, matGlow, false);
        tick.position.set(
            Math.cos(ang) * (L.rLens - 0.026 * S),
            L.lensLocalY + Math.sin(ang) * (L.rLens - 0.026 * S),
            0
        );
        tick.rotation.set(0, 0, ang - Math.PI * 0.5);
        glassOffset.add(tick);
    }
    tickGeo.dispose();

    const lensDomeThick = 0.058 * S;
    const rGlassEdge = L.rLens + 0.006 * S;
    const lensGeo = makeLatheProfile([
        [0, -lensDomeThick],
        [rGlassEdge * 0.36, -lensDomeThick * 0.90],
        [rGlassEdge * 0.70, -lensDomeThick * 0.58],
        [rGlassEdge * 0.96, -lensDomeThick * 0.18],
        [rGlassEdge, 0],
        [rGlassEdge * 0.96, lensDomeThick * 0.18],
        [rGlassEdge * 0.70, lensDomeThick * 0.58],
        [rGlassEdge * 0.36, lensDomeThick * 0.90],
        [0, lensDomeThick]
    ], 28);
    const lensMesh = markNamedPart(makeMesh('magnifier_optical_lens', lensGeo, matGlass, false));
    lensMesh.position.set(0, L.lensLocalY, 0);
    lensMesh.rotation.x = Math.PI * 0.5;
    glassOffset.add(lensMesh);

    const glintPts = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const ang = 2.05 + t * 0.95;
        const rG = L.rLens * 0.72;
        glintPts.push([Math.cos(ang) * rG, L.lensLocalY + Math.sin(ang) * rG, 0.036 * S]);
    }
    const glintGeo = makeTaperedTube(glintPts, [0.006 * S, 0.017 * S, 0.017 * S, 0.006 * S], 14, 8, {
        profile: 'ribbon', aspect: 0.45, normalHint: [0, 0, 1]
    });
    const glintMesh = makeMesh('magnifier_lens_glint', glintGeo, matGlow, false);
    glassOffset.add(glintMesh);

    // ---- 5. Articulated Focal Core & Optional Orbiting Scan Ring ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.lensWorldX, L.lensWorldY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh(
        'magnifier_focus_prism',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0))),
        matGlow,
        false
    );
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    if (hasScanRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [L.lensWorldX, L.lensWorldY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const scanRing = makeMesh('magnifier_scan_ring', new THREE.TorusGeometry(L.rScanRing, 0.016 * S, 8, 32), matMetal);
        scanRing.rotation.set(0.38, 0, -0.26);
        scanRing.userData.allowFloat = true;
        ringPivot.add(scanRing);

        const nodeGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            const node = makeMesh(`magnifier_scan_node_${i + 1}`, nodeGeo, matGlow, false);
            node.position.set(Math.cos(ang) * L.rScanRing, Math.sin(ang) * L.rScanRing, 0);
            node.userData.allowFloat = true;
            scanRing.add(node);
        }
        nodeGeo.dispose();
    }

    // ---- 6. Standard Showcase Socket & Analytical Collider ----
    addSocket('label_anchor', animGroup, [L.lensWorldX, L.lensWorldY + L.rRimOuter + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_magnifier_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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