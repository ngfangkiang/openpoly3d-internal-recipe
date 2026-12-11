// Asset: fiber_optic_transceiver | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: 400G/100G Fiber Optic Transceiver Showcase (SFP+/QSFP-DD) with articulated bail latch, dual LC optical ports, rear gold PCB edge fingers, optional heatsink fins & fiber patch pigtails.

export const meta = {
    id: 'fiber_optic_transceiver',
    name: 'Fiber Optic Transceiver',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'hardware_module', 'hinged_latch'],
    sceneTags: ['fiber', 'optic', 'transceiver', 'sfp', 'qsfp', 'network', 'hardware', 'telecom', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'datacenter_silver', options: ['datacenter_silver', 'obsidian_qsfp', 'cobalt_carrier'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasHeatsink: { type: 'boolean', group: 'structure', default: true },
        hasFiberPigtails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: '400G Silver QSFP Hero', values: { colorway: 'datacenter_silver', accentColor: '', bodyLength: 1.0, hasHeatsink: true, hasFiberPigtails: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 10G SFP+ Bare', values: { colorway: 'cobalt_carrier', accentColor: '', bodyLength: 0.85, hasHeatsink: false, hasFiberPigtails: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: '800G Obsidian OSFP Max', values: { colorway: 'obsidian_qsfp', accentColor: '', bodyLength: 1.2, hasHeatsink: true, hasFiberPigtails: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Optical Link Active', values: { colorway: 'obsidian_qsfp', accentColor: '#00E5FF', bodyLength: 1.05, hasHeatsink: true, hasFiberPigtails: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slim Carrier Patch Unit', values: { colorway: 'cobalt_carrier', accentColor: '#FF9E2C', bodyLength: 0.95, hasHeatsink: false, hasFiberPigtails: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['network_core_switch', 'fiber_patch_panel', 'server_blade_unit', 'optical_power_meter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['datacenter_silver', 'obsidian_qsfp', 'cobalt_carrier'], 'datacenter_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.85, 1.2, 1.0);
    const hasHeatsink = options.hasHeatsink !== undefined ? Boolean(options.hasHeatsink) : true;
    const hasFiberPigtails = options.hasFiberPigtails !== undefined ? Boolean(options.hasFiberPigtails) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasHeatsink, hasFiberPigtails, nightMode, scale: S });

    const PALETTES = {
        datacenter_silver: { chassis: '#C4CDD6', darkMetal: '#3A424D', bail: '#2F6FD6', plinth: '#232830', glow: '#00E5FF', fiber: '#00B8D4', label: '400G QSFP-DD' },
        obsidian_qsfp: { chassis: '#424A54', darkMetal: '#262C34', bail: '#FF7A2F', plinth: '#1E2228', glow: '#FF9E2C', fiber: '#FF9E2C', label: '800G OSFP-DR8' },
        cobalt_carrier: { chassis: '#8EA8C4', darkMetal: '#2E3B4E', bail: '#2BB673', plinth: '#202A36', glow: '#3FB950', fiber: '#3FB950', label: '100G SFP28-LR' }
    };
    const pal = PALETTES[colorway] || PALETTES.datacenter_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        bodyLength,
        hasHeatsink,
        hasFiberPigtails,
        plinthW: 0.72 * S,
        plinthH: 0.13 * S,
        plinthD: 1.08 * S,
        bodyW: 0.40 * S,
        bodyH: 0.23 * S,
        bodyD: 0.86 * bodyLength * S,
        bodyCenterY: 0.44 * S,
        portOffsetX: 0.088 * S,
        rPortLens: 0.040 * S,
        rFerrule: 0.017 * S,
        rFiber: 0.015 * S,
        rStud: 0.014 * S,
        rRing: 0.56 * S,
        pcbW: 0.28 * S,
        pcbH: 0.026 * S,
        pcbD: 0.22 * S
    });

    const matChassis = makeMat('mat_transceiver_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.27, metalness: 0.54, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matDarkMetal = makeMat('mat_transceiver_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.92, microKind: 'panel_lines'
    });
    const matGold = makeMat('mat_transceiver_gold', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBail = makeMat('mat_transceiver_bail', 'secondary_trim', {
        color: pal.bail, roughness: 0.44, metalness: 0.16, microKind: 'knurled_grip'
    });
    const matPlinth = makeMat('mat_transceiver_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.85, metalness: 0.04, microKind: 'rubber'
    });
    const matPcb = makeMat('mat_transceiver_pcb', 'secondary_trim', {
        color: '#1D4D3A', roughness: 0.52, metalness: 0.08
    });
    const matGlass = makeMat('mat_transceiver_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matFiberJacket = makeMat('mat_transceiver_fiber', 'cloth_accent', {
        color: pal.fiber, roughness: 0.36, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.45 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matGlow = makeMat('mat_transceiver_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.datacenter_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_transceiver_chassis) matByName.mat_transceiver_chassis.color.set(p.chassis);
        if (matByName.mat_transceiver_dark_metal) matByName.mat_transceiver_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_transceiver_bail) matByName.mat_transceiver_bail.color.set(p.bail);
        if (matByName.mat_transceiver_plinth) matByName.mat_transceiver_plinth.color.set(p.plinth);
        if (matByName.mat_transceiver_fiber) {
            matByName.mat_transceiver_fiber.color.set(p.fiber);
            setDayEmissive(matByName.mat_transceiver_fiber, g, 0.08);
            setNightEmissive(matByName.mat_transceiver_fiber, g, 0.45);
        }
        if (matByName.mat_transceiver_glow) {
            matByName.mat_transceiver_glow.color.set(g);
            setDayEmissive(matByName.mat_transceiver_glow, g, 0.38);
            setNightEmissive(matByName.mat_transceiver_glow, g, 1.55);
        }
    });

    // ---- 1. Display Plinth, Feet, Risers & Front Spec Plaque ----
    const plinth = markNamedPart(makeMesh('transceiver_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.12 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkMetal);
            foot.position.set(sx * (L.plinthW * 0.38), 0.014 * S, sz * (L.plinthD * 0.40));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthTopY = L.plinthH + 0.018 * S;
    const plinthTrim = makeMesh('plinth_top_trim', makeRoundedBox(L.plinthW * 0.86, 0.018 * S, L.plinthD * 0.88, 0.008 * S, 2, 2.5), matDarkMetal);
    plinthTrim.position.set(0, plinthTopY + 0.004 * S, 0);
    animGroup.add(plinthTrim);

    const plaqueBezel = markNamedPart(makeMesh('plinth_spec_bezel', makeRoundedBox(0.36 * S, 0.088 * S, 0.042 * S, 0.010 * S, 2, 2.55), matDarkMetal));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    const matPlaqueDecal = makeCanvasDecal('mat_plinth_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F141D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 34, 14, h - 68);
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText(pal.label, 62, 74, w - 92);
        ctx2d.fillStyle = '#9FB2C8';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('1310nm LR4  •  LC DUPLEX', 62, 118, w - 92);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('plinth_spec_face', plaqueBezel, matPlaqueDecal, [0.31 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const riserH = (L.bodyCenterY - L.bodyH * 0.5) - plinthTopY + 0.030 * S;
    const riserGeo = makeRoundedBox(0.14 * S, riserH, 0.068 * S, 0.014 * S, 2, 2.5);
    const saddleGeo = makeRoundedBox(L.bodyW * 0.72, 0.036 * S, 0.095 * S, 0.010 * S, 2, 2.5);
    for (const [idx, zPos] of [-L.bodyD * 0.26, L.bodyD * 0.24].entries()) {
        const tag = idx === 0 ? 'rear' : 'front';
        const riser = makeMesh(`plinth_riser_${tag}`, riserGeo, matDarkMetal);
        riser.position.set(0, plinthTopY + riserH * 0.5 - 0.012 * S, zPos);
        const saddle = makeMesh(`plinth_cradle_${tag}`, saddleGeo, matChassis);
        saddle.position.set(0, L.bodyCenterY - L.bodyH * 0.5 - 0.006 * S, zPos);
        animGroup.add(riser, saddle);
    }
    riserGeo.dispose();
    saddleGeo.dispose();

    // ---- 2. Main Transceiver Chassis, EMI Collar, Top Label & Side Channels ----
    const bodyGroup = markNamedPart(mountPivotAtLocal('transceiver_body_pivot', animGroup, [0, L.bodyCenterY, 0], {
        role: 'showcase_body', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-25, 25] }
    }));

    const chassis = markNamedPart(makeMesh('transceiver_chassis', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.030 * S, 3, 2.55), matChassis));
    bodyGroup.add(chassis);

    const emiCollarZ = -L.bodyD * 0.30;
    const emiCollar = markNamedPart(makeMesh('emi_ground_collar', makeRoundedBox(L.bodyW + 0.028 * S, L.bodyH + 0.024 * S, 0.075 * S, 0.014 * S, 2, 2.5), matDarkMetal));
    emiCollar.position.set(0, 0, emiCollarZ);
    bodyGroup.add(emiCollar);

    const emiClipGeo = makeRoundedBox(0.016 * S, 0.044 * S, 0.062 * S, 0.005 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sy of [-0.048 * S, 0.048 * S]) {
            const clip = makeMesh(`emi_clip_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, emiClipGeo, matGold);
            clip.position.set(sx * (L.bodyW * 0.5 + 0.016 * S), sy, emiCollarZ);
            bodyGroup.add(clip);
        }
    }
    emiClipGeo.dispose();

    const sideVentL = makeMesh('side_recess_l', makeRecessedPanel(0.032 * S, L.bodyH * 0.52, L.bodyD * 0.44, 0.018 * S, 0.018 * S, 0.006 * S, { upAxis: '+x' }), matDarkMetal);
    sideVentL.position.set(L.bodyW * 0.5 - 0.006 * S, 0, L.bodyD * 0.08);
    const sideVentR = makeMesh('side_recess_r', makeRecessedPanel(0.032 * S, L.bodyH * 0.52, L.bodyD * 0.44, 0.018 * S, 0.018 * S, 0.006 * S, { upAxis: '-x' }), matDarkMetal);
    sideVentR.position.set(-L.bodyW * 0.5 + 0.006 * S, 0, L.bodyD * 0.08);
    bodyGroup.add(sideVentL, sideVentR);

    const railGeo = makeRoundedBox(0.022 * S, 0.026 * S, L.bodyD * 0.72, 0.007 * S, 2, 2.4);
    const screwGeo = new THREE.CylinderGeometry(L.rStud, L.rStud, 0.016 * S, 8);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`guide_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matChassis);
        rail.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), -L.bodyH * 0.34, L.bodyD * 0.04);
        bodyGroup.add(rail);
        for (const [si, sz] of [-L.bodyD * 0.16, L.bodyD * 0.32].entries()) {
            const screw = makeMesh(`side_torx_${sx > 0 ? 'l' : 'r'}_${si}`, screwGeo, matGold);
            screw.rotation.z = Math.PI * 0.5;
            screw.position.set(sx * (L.bodyW * 0.5 + 0.005 * S), L.bodyH * 0.30, sz);
            bodyGroup.add(screw);
        }
    }
    railGeo.dispose();
    screwGeo.dispose();

    // Top laser-etched spec decal (placed cleanly on front top deck, unobstructed whether heatsink is on or off)
    const matTopLabel = makeCanvasDecal('mat_top_spec_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#18202B';
        ctx2d.fillRect(0, 0, w, 58);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText(pal.label, 24, 42, w - 48);
        ctx2d.fillStyle = '#1B2430';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('SN: OP3D-2026-400G', 24, 102, w - 48);
        ctx2d.fillText('CLASS 1 LASER PRODUCT', 24, 142, w - 48);
        ctx2d.fillStyle = '#202833';
        for (let b = 0; b < 22; b++) {
            const bw = (b % 3 === 0) ? 10 : 5;
            ctx2d.fillRect(26 + b * 18, 168, bw, 58);
        }
        ctx2d.fillStyle = pal.bail;
        ctx2d.fillRect(w - 64, 82, 40, 144);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.04 });

    const labelW = L.bodyW * 0.78;
    const labelH = hasHeatsink ? L.bodyD * 0.28 : L.bodyD * 0.48;
    const labelVOffset = hasHeatsink ? -L.bodyD * 0.28 : -L.bodyD * 0.10;
    mountSurfaceDecal('transceiver_top_label', chassis, matTopLabel, [labelW, labelH], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0, labelVOffset], parent: bodyGroup
    });

    // ---- 3. Conditional Dorsal Heatsink Array (Structure Knob 1) ----
    if (L.hasHeatsink) {
        const hsBaseD = L.bodyD * 0.50;
        const hsCenterZ = -L.bodyD * 0.16;
        const hsBase = markNamedPart(makeMesh('heatsink_baseplate', makeRoundedBox(L.bodyW * 0.88, 0.024 * S, hsBaseD, 0.008 * S, 2, 2.5), matDarkMetal));
        hsBase.position.set(0, L.bodyH * 0.5 + 0.006 * S, hsCenterZ);
        bodyGroup.add(hsBase);

        const finCount = 7;
        const finW = 0.020 * S;
        const finH = 0.068 * S;
        const finGeo = makeRoundedBox(finW, finH, hsBaseD * 0.92, 0.005 * S, 2, 2.4);
        const spanX = L.bodyW * 0.72;
        for (let i = 0; i < finCount; i++) {
            const u = finCount > 1 ? i / (finCount - 1) : 0.5;
            const fx = (u - 0.5) * spanX;
            const fin = makeMesh(`heatsink_fin_${i + 1}`, finGeo, matDarkMetal);
            fin.position.set(fx, L.bodyH * 0.5 + 0.016 * S + finH * 0.5, hsCenterZ);
            bodyGroup.add(fin);
        }
        finGeo.dispose();
    }

    // ---- 4. Front Optical Faceplate (+Z): Dual LC Ports, Lenses, LEDs & Bail Latch ----
    const frontFaceZ = L.bodyD * 0.5;
    const frontFace = markNamedPart(makeMesh('optical_faceplate', makeRecessedPanel(L.bodyW * 0.88, L.bodyH * 0.84, 0.048 * S, 0.024 * S, 0.030 * S, 0.007 * S), matDarkMetal));
    frontFace.position.set(0, 0, frontFaceZ - 0.010 * S);
    bodyGroup.add(frontFace);

    const shroudGeo = makeRoundedBox(0.118 * S, 0.112 * S, 0.044 * S, 0.012 * S, 2, 2.5);
    const lensGeo = new THREE.CylinderGeometry(L.rPortLens, L.rPortLens, 0.018 * S, 16);
    const ferruleGeo = new THREE.CylinderGeometry(L.rFerrule, L.rFerrule, 0.026 * S, 12);
    const ledGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);

    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'rx' : 'tx';
        const px = sx * L.portOffsetX;
        const shroud = makeMesh(`lc_port_shroud_${tag}`, shroudGeo, matChassis);
        shroud.position.set(px, 0.008 * S, frontFaceZ + 0.008 * S);

        const lens = makeMesh(`lc_port_lens_${tag}`, lensGeo, matGlass, false);
        lens.rotation.x = Math.PI * 0.5;
        lens.position.set(px, 0.008 * S, frontFaceZ + 0.024 * S);

        const ferrule = makeMesh(`lc_laser_ferrule_${tag}`, ferruleGeo, matGlow, false);
        ferrule.rotation.x = Math.PI * 0.5;
        ferrule.position.set(px, 0.008 * S, frontFaceZ + 0.012 * S);

        const led = makeMesh(`status_led_${tag}`, ledGeo, matGlow, false);
        led.position.set(px * 0.72, L.bodyH * 0.34, frontFaceZ + 0.012 * S);

        bodyGroup.add(shroud, lens, ferrule, led);
    }
    shroudGeo.dispose();
    lensGeo.dispose();
    ferruleGeo.dispose();
    ledGeo.dispose();

    // Articulated Pull-Tab Bail Latch (Zeroed Rest Pose via makeOffsetGroup)
    const bailPivot = markNamedPart(mountPivotAtLocal('bail_latch_pivot', bodyGroup, [0, -L.bodyH * 0.35, frontFaceZ + 0.004 * S], {
        role: 'latch_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 95] }
    }));
    const bailOffset = makeOffsetGroup(bailPivot, 'bail_latch_offset', { rot: [0.16, 0, 0] });

    const bailHalfW = L.bodyW * 0.44;
    const bailReachZ = 0.135 * S;
    const bailWireGeo = makeTaperedTube([
        [-bailHalfW, 0, -0.010 * S],
        [-bailHalfW, -0.012 * S, bailReachZ],
        [bailHalfW, -0.012 * S, bailReachZ],
        [bailHalfW, 0, -0.010 * S]
    ], 0.014 * S, 24, 8, { profile: 'strap', aspect: 0.72, widthHint: [0, 1, 0] });
    const bailWire = makeMesh('bail_wire_arm', bailWireGeo, matBail);
    const bailHandle = markNamedPart(makeMesh('bail_pull_tab', makeRoundedBox(bailHalfW * 1.32, 0.036 * S, 0.046 * S, 0.010 * S, 2, 2.5), matBail));
    bailHandle.position.set(0, -0.012 * S, bailReachZ + 0.012 * S);
    bailOffset.add(bailWire, bailHandle);

    const pinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.032 * S, 10);
    for (const sx of [-1, 1]) {
        const pin = makeMesh(`bail_hinge_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matGold);
        pin.rotation.z = Math.PI * 0.5;
        pin.position.set(sx * bailHalfW, -L.bodyH * 0.35, frontFaceZ + 0.004 * S);
        bodyGroup.add(pin);
    }
    pinGeo.dispose();

    // ---- 5. Conditional Fiber Patch Pigtails OR Silicone Dust Caps (Structure Knob 2) ----
    if (L.hasFiberPigtails) {
        const bootGeo = makeRoundedBox(0.072 * S, 0.070 * S, 0.115 * S, 0.012 * S, 2, 2.5);
        const strainGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.024 * S, 0.032 * S], [0.018 * S, 0.072 * S], [0, 0.072 * S]
        ], 12);
        const cableClip = makeMesh('plinth_cable_clip', makeRoundedBox(0.24 * S, 0.044 * S, 0.056 * S, 0.010 * S, 2, 2.5), matDarkMetal);
        cableClip.position.set(0, plinthTopY + 0.022 * S, L.plinthD * 0.34);
        animGroup.add(cableClip);

        for (const [idx, sx] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'rx' : 'tx';
            const px = sx * L.portOffsetX;
            const boot = markNamedPart(makeMesh(`lc_connector_boot_${tag}`, bootGeo, matBail));
            boot.position.set(px, 0.008 * S, frontFaceZ + 0.068 * S);
            const strain = makeMesh(`lc_strain_relief_${tag}`, strainGeo, matDarkMetal);
            strain.rotation.x = Math.PI * 0.5;
            strain.position.set(px, 0.008 * S, frontFaceZ + 0.120 * S);
            bodyGroup.add(boot, strain);

            const startZ = frontFaceZ + 0.180 * S;
            const clipLocalY = (plinthTopY + 0.026 * S) - L.bodyCenterY;
            const clipLocalZ = L.plinthD * 0.34;
            const fiberCurveGeo = makeTaperedTube([
                [px, 0.008 * S, startZ],
                [px * 1.18, -0.04 * S, startZ + 0.11 * S],
                [px * 1.05, clipLocalY + 0.09 * S, clipLocalZ + 0.16 * S],
                [px * 0.65, clipLocalY, clipLocalZ]
            ], L.rFiber, 20, 8, { profile: 'round' });
            const fiberCable = makeMesh(`fiber_patch_cable_${tag}`, fiberCurveGeo, matFiberJacket);
            bodyGroup.add(fiberCable);
        }
        bootGeo.dispose();
        strainGeo.dispose();
    } else {
        const capGeo = makeRoundedBox(0.076 * S, 0.074 * S, 0.052 * S, 0.012 * S, 2, 2.4);
        const capLoopGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 16);
        for (const [idx, sx] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'rx' : 'tx';
            const px = sx * L.portOffsetX;
            const cap = makeMesh(`lc_dust_cap_${tag}`, capGeo, matPlinth);
            cap.position.set(px, 0.008 * S, frontFaceZ + 0.036 * S);
            const loop = makeMesh(`lc_dust_loop_${tag}`, capLoopGeo, matPlinth);
            loop.rotation.y = Math.PI * 0.5;
            loop.position.set(px, 0.008 * S, frontFaceZ + 0.072 * S);
            bodyGroup.add(cap, loop);
        }
        capGeo.dispose();
        capLoopGeo.dispose();
    }

    // ---- 6. Rear Electrical PCB Edge Connector (-Z) with Gold Contact Fingers ----
    const rearFaceZ = -L.bodyD * 0.5;
    const rearCage = markNamedPart(makeMesh('rear_connector_cage', makeRecessedPanel(L.bodyW * 0.86, L.bodyH * 0.80, 0.044 * S, 0.024 * S, 0.026 * S, 0.007 * S), matDarkMetal));
    rearCage.rotation.y = Math.PI;
    rearCage.position.set(0, 0, rearFaceZ + 0.010 * S);
    bodyGroup.add(rearCage);

    const pcbTongue = markNamedPart(makeMesh('pcb_edge_tongue', makeRoundedBox(L.pcbW, L.pcbH, L.pcbD, 0.006 * S, 2, 2.4), matPcb));
    pcbTongue.position.set(0, -0.012 * S, rearFaceZ - L.pcbD * 0.44);
    bodyGroup.add(pcbTongue);

    const fingerCount = 6;
    const fingerGeo = makeRoundedBox(0.022 * S, 0.008 * S, L.pcbD * 0.68, 0.002 * S, 1, 2.2);
    const fingerSpan = L.pcbW * 0.76;
    for (let i = 0; i < fingerCount; i++) {
        const u = i / (fingerCount - 1);
        const fx = (u - 0.5) * fingerSpan;
        const fTop = makeMesh(`pcb_gold_finger_t_${i + 1}`, fingerGeo, matGold);
        fTop.position.set(fx, -0.012 * S + L.pcbH * 0.5 + 0.002 * S, rearFaceZ - L.pcbD * 0.46);
        const fBot = makeMesh(`pcb_gold_finger_b_${i + 1}`, fingerGeo, matGold);
        fBot.position.set(fx, -0.012 * S - L.pcbH * 0.5 - 0.002 * S, rearFaceZ - L.pcbD * 0.46);
        bodyGroup.add(fTop, fBot);
    }
    fingerGeo.dispose();

    const bossGeo = makeRoundedBox(0.044 * S, 0.048 * S, 0.056 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const boss = makeMesh(`rear_align_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matChassis);
        boss.position.set(sx * (L.bodyW * 0.38), 0.052 * S, rearFaceZ - 0.018 * S);
        bodyGroup.add(boss);
    }
    bossGeo.dispose();

    // ---- 7. Showcase Optical Wavelength Core & Orbital Telemetry Ring ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyGroup, [0, L.bodyH * 0.5 + (L.hasHeatsink ? 0.20 : 0.14) * S, L.bodyD * 0.18], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh('optical_wavelength_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.012 * S, 8, 32);
    const orbitRing = makeMesh('telemetry_orbit_ring', ringGeo, matGold, false);
    orbitRing.rotation.set(Math.PI * 0.44, 0, 0.18);
    orbitRing.userData.allowFloat = true;
    ringPivot.add(orbitRing);
    ringGeo.dispose();

    // ---- 8. Standard Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.bodyCenterY + L.bodyH * 0.5 + (L.hasHeatsink ? 0.34 : 0.28) * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('optical_port_front', bodyGroup, [0, 0.008 * S, frontFaceZ + 0.025 * S], [0, 0, 0], { accepts: ['pipe_port', 'vfx_muzzle'] });

    addAutoCollider(plinth, { name: 'col_transceiver_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(chassis, { name: 'col_transceiver_body', type: 'box', parentNode: bodyGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}