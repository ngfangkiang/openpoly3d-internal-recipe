// Asset: ergonomic_seam_ripper | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: #9 web3d_showcase (commercial_product) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'ergonomic_seam_ripper',
    name: 'Ergonomic Seam Ripper',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_tool', 'ergonomic_grip'],
    sceneTags: ['sewing', 'craft', 'tool', 'seam_ripper', 'ergonomic', 'product', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'atelier_teal', options: ['atelier_teal', 'berry_coral', 'midnight_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleGirth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSafetyCap: { type: 'boolean', group: 'structure', default: false },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Atelier Teal Showcase', values: { colorway: 'atelier_teal', accentColor: '', handleGirth: 1.0, hasSafetyCap: false, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Handheld Coral', values: { colorway: 'berry_coral', accentColor: '', handleGirth: 0.85, hasSafetyCap: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Capped Collector', values: { colorway: 'midnight_brass', accentColor: '', handleGirth: 1.2, hasSafetyCap: true, hasPedestal: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night LED Stitch Light', values: { colorway: 'atelier_teal', accentColor: '#00E5FF', handleGirth: 1.05, hasSafetyCap: false, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Capped Studio Tool', values: { colorway: 'berry_coral', accentColor: '#FF9E2C', handleGirth: 1.1, hasSafetyCap: true, hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tailor_fabric_shears', 'rotary_fabric_cutter', 'magnetic_pin_cushion', 'wooden_thread_spool_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['atelier_teal', 'berry_coral', 'midnight_brass'], 'atelier_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleGirth = clamp(options.handleGirth, 0.85, 1.2, 1.0);
    const hasSafetyCap = options.hasSafetyCap !== undefined ? Boolean(options.hasSafetyCap) : false;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, handleGirth, hasSafetyCap, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        atelier_teal: { body: '#2E8B8B', grip: '#253238', metal: '#C4CED8', ferrule: '#B8C4D0', ball: '#D92B3A', plinth: '#262C34', glow: '#00E5FF' },
        berry_coral: { body: '#D9536F', grip: '#3A2830', metal: '#DCE4EC', ferrule: '#C8D0D8', ball: '#E63946', plinth: '#2E262A', glow: '#FF9E2C' },
        midnight_brass: { body: '#2B3A4E', grip: '#1D232B', metal: '#D4A24C', ferrule: '#C9973E', ball: '#D92B3A', plinth: '#23201E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.atelier_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.14 * S : 0;
    const cradleH = hasPedestal ? 0.065 * S : 0;
    const toolBaseY = plinthH + cradleH;
    const handleH = 0.66 * S;
    const ferruleH = 0.115 * S;
    const ferruleTopY = handleH + ferruleH;
    const shankH = 0.105 * S;
    const forkSplitY = ferruleTopY + shankH;
    const bladeTipY = forkSplitY + 0.24 * S;
    const shortTipY = forkSplitY + 0.115 * S;

    const L = strictLayout({
        S,
        plinthW: 0.62 * S,
        plinthH,
        plinthD: 0.50 * S,
        cradleH,
        toolBaseY,
        handleH,
        rPommel: 0.072 * S * handleGirth,
        rBelly: 0.102 * S * handleGirth,
        rNeck: 0.056 * S * handleGirth,
        ferruleH,
        ferruleTopY,
        shankH,
        forkSplitY,
        bladeTipY,
        shortTipY,
        rShank: 0.022 * S,
        rBall: 0.025 * S,
        rCap: 0.074 * S,
        capH: 0.39 * S,
        topAnchorY: toolBaseY + bladeTipY + 0.14 * S
    });

    const matBody = makeMat('mat_ripper_body', 'primary_surface', {
        color: pal.body, roughness: 0.30, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.16
    });
    const matGrip = makeMat('mat_ripper_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_ripper_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.94
    });
    const matFerrule = makeMat('mat_ripper_ferrule', 'metal_hardware', {
        color: pal.ferrule, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90
    });
    const matSafetyBall = makeMat('mat_ripper_safety_ball', 'cloth_accent', {
        color: pal.ball, roughness: 0.10, metalness: 0.08, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.10
    });
    const matPlinth = makeMat('mat_ripper_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_ripper_cap_glass', 'glass_clear', {
        color: '#DCEFF8', roughness: 0.10, metalness: 0.06,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ripper_led_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.atelier_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ripper_body) matByName.mat_ripper_body.color.set(p.body);
        if (matByName.mat_ripper_grip) matByName.mat_ripper_grip.color.set(p.grip);
        if (matByName.mat_ripper_steel) matByName.mat_ripper_steel.color.set(p.metal);
        if (matByName.mat_ripper_ferrule) matByName.mat_ripper_ferrule.color.set(p.ferrule);
        if (matByName.mat_ripper_safety_ball) matByName.mat_ripper_safety_ball.color.set(p.ball);
        if (matByName.mat_ripper_plinth) matByName.mat_ripper_plinth.color.set(p.plinth);
        if (matByName.mat_ripper_led_glow) {
            matByName.mat_ripper_led_glow.color.set(g);
            setDayEmissive(matByName.mat_ripper_led_glow, g, 0.22);
            setNightEmissive(matByName.mat_ripper_led_glow, g, 1.55);
        }
    });

    // Turntable or direct tool host
    let ripperHost = animGroup;
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'ripper_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`ripper_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFerrule);
                foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthTrimRing = makeMesh(
            'ripper_plinth_trim_ring',
            makeLatheProfile([
                [0, 0], [0.21 * S, 0], [0.22 * S, 0.014 * S], [0.205 * S, 0.026 * S], [0, 0.026 * S]
            ], lodSeg(24, 16)),
            matFerrule
        );
        plinthTrimRing.position.set(0, L.plinthH - 0.006 * S, 0);
        animGroup.add(plinthTrimRing);

        const plaqueHousing = markNamedPart(makeMesh(
            'ripper_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.6),
            matFerrule
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_ripper_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121821';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F4F8FB';
            ctx2d.font = 'bold 38px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ERGONOMIC RIPPER', w * 0.5, h * 0.38, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('PRECISION STEEL · PRO', w * 0.5, h * 0.72, w - 64);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('ripper_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const turntablePivot = markNamedPart(mountPivotAtLocal('turntable_pivot', animGroup, [0, L.plinthH, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const cradleCup = markNamedPart(makeMesh(
            'ripper_cradle_cup',
            makeLatheProfile([
                [0, -0.01 * S],
                [0.145 * S, -0.01 * S],
                [0.148 * S, 0.018 * S],
                [L.rPommel * 1.24, 0.036 * S],
                [L.rPommel * 1.20, L.cradleH + 0.032 * S],
                [L.rPommel * 1.02, L.cradleH + 0.032 * S],
                [0, L.cradleH + 0.012 * S]
            ], lodSeg(24, 16)),
            matGrip
        ));
        turntablePivot.add(cradleCup);

        const cradleCollar = makeMesh(
            'ripper_cradle_accent_ring',
            new THREE.TorusGeometry(L.rPommel * 1.18, 0.009 * S, 8, lodSeg(24, 14)),
            matMetal
        );
        cradleCollar.rotation.x = Math.PI * 0.5;
        cradleCollar.position.set(0, L.cradleH + 0.028 * S, 0);
        turntablePivot.add(cradleCollar);

        const toolMount = makeGroup('ripper_tool_mount');
        toolMount.position.set(0, L.cradleH, 0);
        turntablePivot.add(toolMount);
        ripperHost = toolMount;
    }

    // Ergonomic sculpted handle cross-section (16-pt flattened oval with anti-roll back spine)
    const handleProfile = [];
    const profSegs = 16;
    for (let i = 0; i < profSegs; i++) {
        const a = (i / profSegs) * Math.PI * 2;
        const cx = Math.cos(a);
        const cz = Math.sin(a);
        const backFlat = cz < 0 ? 1.0 - 0.14 * Math.pow(-cz, 2) : 1.0 + 0.06 * Math.pow(cz, 2);
        const sidePinch = 1.0 + 0.08 * Math.pow(Math.abs(cx), 2);
        handleProfile.push([cx * sidePinch, cz * backFlat]);
    }

    const handlePath = [
        [0, 0.0, 0],
        [0, L.handleH * 0.18, 0.004 * S],
        [0, L.handleH * 0.48, 0.010 * S],
        [0, L.handleH * 0.78, 0.004 * S],
        [0, L.handleH, 0]
    ];
    const handleStations = [
        { t: 0.00, profile: handleProfile, scaleX: L.rPommel * 0.90, scaleY: L.rPommel * 0.80 },
        { t: 0.14, profile: handleProfile, scaleX: L.rPommel * 1.10, scaleY: L.rPommel * 0.98 },
        { t: 0.44, profile: handleProfile, scaleX: L.rBelly * 1.06, scaleY: L.rBelly * 0.92 },
        { t: 0.74, profile: handleProfile, scaleX: L.rBelly * 0.80, scaleY: L.rBelly * 0.76 },
        { t: 0.90, profile: handleProfile, scaleX: L.rNeck * 1.14, scaleY: L.rNeck * 1.08 },
        { t: 1.00, profile: handleProfile, scaleX: L.rNeck, scaleY: L.rNeck }
    ];

    const handleShell = markNamedPart(makeMesh(
        'ripper_handle_shell',
        makeLoftSurface(handlePath, handleStations, {
            tubularSeg: lodSeg(20, 12), radialSeg: profSegs,
            normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        }),
        matBody
    ));
    ripperHost.add(handleShell);

    // Pommel end cap & rear lanyard eyelet
    const pommelCap = markNamedPart(makeMesh(
        'ripper_pommel_cap',
        makeLatheProfile([
            [0, -0.018 * S],
            [L.rPommel * 0.78, -0.018 * S],
            [L.rPommel * 0.92, -0.004 * S],
            [L.rPommel * 0.90, 0.030 * S],
            [0, 0.030 * S]
        ], lodSeg(20, 14)),
        matFerrule
    ));
    ripperHost.add(pommelCap);

    const lanyardRing = makeMesh(
        'ripper_lanyard_eyelet',
        new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 16),
        matMetal
    );
    lanyardRing.position.set(0, 0.036 * S, -L.rPommel * 0.76);
    ripperHost.add(lanyardRing);

    // Dual soft-touch elastomer side bolsters hugging the ergonomic swell
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sidePts = [
            [sx * L.rPommel * 0.96, L.handleH * 0.14, 0.003 * S],
            [sx * L.rBelly * 0.98, L.handleH * 0.44, 0.009 * S],
            [sx * L.rBelly * 0.76, L.handleH * 0.72, 0.005 * S],
            [sx * L.rNeck * 1.02, L.handleH * 0.87, 0.001 * S]
        ];
        const bolster = markNamedPart(makeMesh(
            `ripper_side_grip_${tag}`,
            makeTaperedTube(sidePts, [0.022 * S, 0.032 * S, 0.024 * S, 0.014 * S], lodSeg(14, 10), 10, {
                profile: 'd_trim', aspect: 1.55, normalHint: [sx, 0, 0]
            }),
            matGrip
        ));
        ripperHost.add(bolster);
    }

    // Front recessed thumb pad & rear anti-roll elastomer spine
    const thumbPad = markNamedPart(makeMesh(
        'ripper_thumb_recess_pad',
        makeRecessedPanel(L.rBelly * 0.92, L.handleH * 0.25, 0.036 * S, 0.012 * S, 0.012 * S, 0.005 * S),
        matGrip
    ));
    thumbPad.position.set(0, L.handleH * 0.56, L.rBelly * 0.80);
    thumbPad.rotation.x = -0.07;
    ripperHost.add(thumbPad);

    const rearSpine = markNamedPart(makeMesh(
        'ripper_rear_antiroll_spine',
        makeRoundedBox(L.rBelly * 0.56, L.handleH * 0.52, 0.034 * S, 0.011 * S, 2, roleProfile.smoothness),
        matGrip
    ));
    rearSpine.position.set(0, L.handleH * 0.44, -L.rBelly * 0.68);
    ripperHost.add(rearSpine);

    // Tactile pinch-zone grip ribs (front & rear)
    const ribYs = [0.71, 0.76, 0.81, 0.86];
    const ribGeo = makeRoundedBox(L.rNeck * 1.18, 0.014 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < ribYs.length; i++) {
        const ry = L.handleH * ribYs[i];
        const zOff = L.rNeck * (1.24 - i * 0.06);
        const frontRib = makeMesh(`ripper_pinch_rib_f_${i + 1}`, ribGeo, matGrip);
        frontRib.position.set(0, ry, zOff);
        const rearRib = makeMesh(`ripper_pinch_rib_b_${i + 1}`, ribGeo, matGrip);
        rearRib.position.set(0, ry, -zOff * 0.92);
        ripperHost.add(frontRib, rearRib);
    }
    ribGeo.dispose();

    // Brushed metallic brand crest medallion on rear lower handle
    const crestDisc = makeMesh(
        'ripper_brand_crest',
        makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.028 * S, 0.007 * S], [0.022 * S, 0.012 * S], [0, 0.012 * S]
        ], 16),
        matMetal
    );
    crestDisc.rotation.x = -Math.PI * 0.5;
    crestDisc.position.set(0, L.handleH * 0.24, -L.rBelly * 0.78);
    ripperHost.add(crestDisc);

    // Stepped metal ferrule & built-in LED stitch-light ring
    const ferruleMesh = markNamedPart(makeMesh(
        'ripper_metal_ferrule',
        makeLatheProfile([
            [0, -0.024 * S],
            [L.rNeck * 1.06, -0.024 * S],
            [L.rNeck * 1.12, 0.014 * S],
            [L.rNeck * 1.00, 0.024 * S],
            [L.rNeck * 1.02, 0.062 * S],
            [L.rNeck * 0.74, L.ferruleH - 0.012 * S],
            [L.rShank * 1.42, L.ferruleH],
            [0, L.ferruleH]
        ], lodSeg(24, 16)),
        matFerrule
    ));
    ferruleMesh.position.set(0, L.handleH, 0);
    ripperHost.add(ferruleMesh);

    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rv = makeMesh(`ripper_ferrule_rivet_${i + 1}`, rivetGeo, matMetal);
        rv.position.set(Math.cos(ang) * L.rNeck * 1.02, L.handleH + 0.042 * S, Math.sin(ang) * L.rNeck * 1.02);
        ripperHost.add(rv);
    }
    rivetGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ripperHost, [0, L.handleH + 0.072 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ledRing = markNamedPart(makeMesh(
        'ripper_led_light_ring',
        new THREE.TorusGeometry(L.rNeck * 0.90, 0.009 * S, 8, lodSeg(24, 14)),
        matGlow,
        false
    ));
    ledRing.rotation.x = Math.PI * 0.5;
    corePivot.add(ledRing);

    const ledPipGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    for (const sz of [-1, 1]) {
        const pip = makeMesh(`ripper_led_lens_${sz > 0 ? 'f' : 'b'}`, ledPipGeo, matGlow, false);
        pip.position.set(0, 0.016 * S, sz * L.rNeck * 0.72);
        corePivot.add(pip);
    }
    ledPipGeo.dispose();

    // Precision steel blade shank
    const bladeShank = markNamedPart(makeMesh(
        'ripper_blade_shank',
        makeLatheProfile([
            [0, -0.025 * S],
            [L.rShank * 1.15, -0.025 * S],
            [L.rShank * 1.00, 0.030 * S],
            [L.rShank * 0.88, L.shankH + 0.015 * S],
            [0, L.shankH + 0.015 * S]
        ], lodSeg(18, 12)),
        matMetal
    ));
    bladeShank.position.set(0, L.ferruleTopY, 0);
    ripperHost.add(bladeShank);

    // Long sharp pointed prong (+X sweeping up to needle tip)
    const longProngPts = [
        [0.004 * S, L.forkSplitY - 0.016 * S, 0],
        [0.032 * S, L.forkSplitY + 0.055 * S, 0.005 * S],
        [0.034 * S, L.forkSplitY + 0.145 * S, 0.010 * S],
        [0.016 * S, L.bladeTipY, 0.014 * S]
    ];
    const longProng = markNamedPart(makeMesh(
        'ripper_long_sharp_prong',
        bakeConvexEdgeHighlight(makeTaperedTube(longProngPts, [0.017 * S, 0.015 * S, 0.010 * S, 0.0028 * S], lodSeg(16, 10), 10, {
            profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1]
        })),
        matMetal
    ));
    ripperHost.add(longProng);

    // Short safety prong (-X)
    const shortProngPts = [
        [-0.004 * S, L.forkSplitY - 0.016 * S, 0],
        [-0.030 * S, L.forkSplitY + 0.045 * S, 0],
        [-0.032 * S, L.shortTipY, 0]
    ];
    const shortProng = markNamedPart(makeMesh(
        'ripper_short_safety_prong',
        makeTaperedTube(shortProngPts, [0.015 * S, 0.012 * S, 0.009 * S], lodSeg(12, 8), 10, {
            profile: 'round'
        }),
        matMetal
    ));
    ripperHost.add(shortProng);

    // Honed crescent cutting blade nestled inside the U-valley
    const valleyBladePts = [
        [-0.026 * S, 0.048 * S],
        [-0.014 * S, 0.014 * S],
        [0.0, 0.004 * S],
        [0.016 * S, 0.016 * S],
        [0.028 * S, 0.056 * S],
        [0.020 * S, 0.002 * S],
        [0.0, -0.014 * S],
        [-0.020 * S, 0.002 * S]
    ];
    const valleyBlade = markNamedPart(makeMesh(
        'ripper_cutting_valley_blade',
        bakeConvexEdgeHighlight(makeBeveledExtrude(valleyBladePts, 0.012 * S, 0.0025 * S, {
            axis: 'z', bevelSegments: 2, smoothBevel: true
        })),
        matMetal
    ));
    valleyBlade.position.set(0, L.forkSplitY + 0.006 * S, 0);
    ripperHost.add(valleyBlade);

    // Iconic glossy red safety ball + steel mounting collar
    const ballCollar = makeMesh(
        'ripper_ball_collar',
        makeLatheProfile([
            [0, -0.010 * S], [0.012 * S, -0.010 * S], [0.013 * S, 0.008 * S], [0, 0.008 * S]
        ], 12),
        matMetal
    );
    ballCollar.position.set(-0.032 * S, L.shortTipY, 0);
    ripperHost.add(ballCollar);

    const safetyBall = markNamedPart(makeMesh(
        'ripper_red_safety_ball',
        new THREE.SphereGeometry(L.rBall, lodSeg(18, 12), lodSeg(14, 10)),
        matSafetyBall
    ));
    safetyBall.position.set(-0.032 * S, L.shortTipY + L.rBall * 0.72, 0);
    ripperHost.add(safetyBall);

    // Optional crystal-clear fluted protective safety cap
    if (hasSafetyCap) {
        const capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', ripperHost, [0, L.handleH + 0.055 * S, 0], {
            role: 'cap_slide', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [0, 0.28 * S] }, defaultOpenRatio: 0
        }));
        const capOffset = makeOffsetGroup(capPivot, 'cap_offset', [0, 0, 0], [0, 0, 0]);

        const capRim = markNamedPart(makeMesh(
            'ripper_cap_rim_collar',
            makeLatheProfile([
                [0, 0], [L.rCap * 0.96, 0], [L.rCap * 1.02, 0.016 * S], [L.rCap * 0.96, 0.030 * S], [0, 0.030 * S]
            ], lodSeg(24, 14)),
            matFerrule
        ));
        capOffset.add(capRim);

        const capDome = markNamedPart(makeMesh(
            'ripper_cap_clear_shell',
            makeLatheProfile([
                [0, 0.018 * S],
                [L.rCap * 0.94, 0.018 * S],
                [L.rCap * 0.92, L.capH * 0.55],
                [L.rCap * 0.78, L.capH * 0.84],
                [L.rCap * 0.44, L.capH * 0.97],
                [0, L.capH]
            ], lodSeg(24, 16)),
            matGlass,
            false
        ));
        capOffset.add(capDome);

        const fluteGeo = makeRoundedBox(0.010 * S, L.capH * 0.62, 0.010 * S, 0.003 * S, 2, 2.4);
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const fl = makeMesh(`ripper_cap_flute_${i + 1}`, fluteGeo, matGlass, false);
            fl.position.set(Math.cos(ang) * L.rCap * 0.91, L.capH * 0.36, Math.sin(ang) * L.rCap * 0.91);
            fl.rotation.y = -ang;
            capOffset.add(fl);
        }
        fluteGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', ripperHost, [0, L.handleH * 0.48, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_seam_ripper_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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