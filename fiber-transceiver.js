// Asset: fiber_transceiver | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: 100G QSFP28/SFP+ Optical Fiber Transceiver Showcase (Duplex LC, Articulated Bail Latch, Gold-Finger PCB)
// Rig: handheld_showcase (Zeroed latch_pivot + core_pivot, label_anchor + optical_port_tx/rx sockets)

export const meta = {
    id: 'fiber_transceiver',
    name: 'Optical Fiber Transceiver Module',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'optical_module', 'hinge_latch'],
    sceneTags: ['fiber', 'transceiver', 'optics', 'network', 'hardware', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_datacenter', options: ['silver_datacenter', 'obsidian_pro', 'copper_industrial'] },
        bodyLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.05 },
        finCount: { type: 'integer', group: 'structure', default: 5, min: 0, max: 7, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        latchOpen: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: '100G Silver Datacenter', values: { colorway: 'silver_datacenter', bodyLength: 1.05, finCount: 5, hasPedestal: true, latchOpen: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare SFP+', values: { colorway: 'obsidian_pro', bodyLength: 0.85, finCount: 0, hasPedestal: false, latchOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: '400G Copper Heatsink', values: { colorway: 'copper_industrial', bodyLength: 1.25, finCount: 7, hasPedestal: true, latchOpen: 0.35, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Laser Link', values: { colorway: 'obsidian_pro', bodyLength: 1.05, finCount: 6, hasPedestal: true, latchOpen: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Benchtop Open-Latch Unit', values: { colorway: 'silver_datacenter', bodyLength: 1.15, finCount: 4, hasPedestal: false, latchOpen: 0.50, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['network_rack_switch', 'fiber_patch_cable_coil', 'optical_power_meter', 'server_blade_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_datacenter', 'obsidian_pro', 'copper_industrial'], 'silver_datacenter');
    const bodyLength = clamp(options.bodyLength, 0.85, 1.25, 1.05);
    const finCount = clampInt(options.finCount, 0, 7, 5);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const latchOpen = clamp(options.latchOpen, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, bodyLength, finCount, hasPedestal, latchOpen, nightMode, scale: S });

    const PALETTES = {
        silver_datacenter: {
            chassis: '#C8D2DC',
            collar: '#9AA6B4',
            trim: '#252B34',
            latch: '#2F6FD6',
            pcb: '#1D543E',
            glow: '#00E5FF',
            labelAccent: '#2F6FD6',
            specTitle: '100GBASE-LR4',
            specSub: '1310nm · 10km SMF'
        },
        obsidian_pro: {
            chassis: '#363E4A',
            collar: '#525C6A',
            trim: '#1A1E26',
            latch: '#C93B4B',
            pcb: '#194538',
            glow: '#FF3B6B',
            labelAccent: '#FF3B6B',
            specTitle: '400GBASE-DR4',
            specSub: '1310nm · 500m MPO'
        },
        copper_industrial: {
            chassis: '#A8744C',
            collar: '#7A5438',
            trim: '#282524',
            latch: '#D4A24C',
            pcb: '#234A3C',
            glow: '#FF9E2C',
            labelAccent: '#FF9E2C',
            specTitle: '25GBASE-ER IND',
            specSub: '-40°C..85°C · 40km'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.silver_datacenter;

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH: 0.11 * S,
        plinthD: (bodyLength * 0.88 + 0.16) * S,
        cradleH: 0.15 * S,
        bodyW: 0.42 * S,
        bodyH: 0.24 * S,
        bodyD: bodyLength * S,
        bodyCenterY: (hasPedestal ? (0.11 + 0.15 + 0.12) : (0.022 + 0.12)) * S,
        collarD: 0.14 * S,
        pcbW: 0.30 * S,
        pcbH: 0.028 * S,
        pcbD: 0.22 * S,
        rFerrule: 0.036 * S,
        rLens: 0.024 * S,
        rFastener: 0.015 * S,
        rCore: 0.036 * S
    });

    const bodyFrontZ = L.bodyD * 0.5;
    const bodyRearZ = -L.bodyD * 0.5;
    const bodyTopY = L.bodyCenterY + L.bodyH * 0.5;
    const bodyBotY = L.bodyCenterY - L.bodyH * 0.5;

    const matChassis = makeMat('mat_tx_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matCollar = makeMat('mat_tx_collar', 'metal_hardware', {
        color: pal.collar, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matTrim = makeMat('mat_tx_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matLatch = makeMat('mat_tx_latch', 'primary_surface', {
        color: pal.latch, roughness: 0.38, metalness: 0.12, hdrClearcoat: 0.55
    });
    const matGold = makeMat('mat_tx_gold', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matPcb = makeMat('mat_tx_pcb', 'secondary_trim', {
        color: pal.pcb, roughness: 0.54, metalness: 0.08, microKind: 'panel_lines'
    });
    const matCeramic = makeMat('mat_tx_ceramic', 'secondary_trim', {
        color: '#EEF3F7', roughness: 0.42, metalness: 0.02
    });
    const matGlass = makeMat('mat_tx_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tx_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_datacenter;
        if (matByName.mat_tx_chassis) matByName.mat_tx_chassis.color.set(p.chassis);
        if (matByName.mat_tx_collar) matByName.mat_tx_collar.color.set(p.collar);
        if (matByName.mat_tx_trim) matByName.mat_tx_trim.color.set(p.trim);
        if (matByName.mat_tx_latch) matByName.mat_tx_latch.color.set(p.latch);
        if (matByName.mat_tx_pcb) matByName.mat_tx_pcb.color.set(p.pcb);
        if (matByName.mat_tx_glow) {
            matByName.mat_tx_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_tx_glow, p.glow, 0.35);
            setNightEmissive(matByName.mat_tx_glow, p.glow, 1.55);
        }
    });

    // ---- 1. Showcase Pedestal or Bare Rubber Bumpers ----
    let plinthMesh = null;
    if (hasPedestal) {
        plinthMesh = markNamedPart(makeMesh(
            'transceiver_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
            matTrim
        ));
        plinthMesh.position.set(0, L.plinthH * 0.5 + 0.014 * S, 0);
        animGroup.add(plinthMesh);

        const footGeo = makeRoundedBox(0.10 * S, 0.024 * S, 0.10 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matCollar);
                foot.position.set(sx * L.plinthW * 0.38, 0.012 * S, sz * L.plinthD * 0.38);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const cradleGeo = makeRoundedBox(0.32 * S, L.cradleH + 0.036 * S, 0.10 * S, 0.018 * S, 2, 2.5);
        const cradlePadGeo = makeRoundedBox(0.35 * S, 0.026 * S, 0.12 * S, 0.008 * S, 2, 2.4);
        for (const [idx, zFrac] of [-0.26, 0.24].entries()) {
            const cz = zFrac * L.bodyD;
            const stanchion = markNamedPart(makeMesh(`plinth_cradle_${idx + 1}`, cradleGeo, matCollar));
            stanchion.position.set(0, L.plinthH + L.cradleH * 0.5 + 0.014 * S, cz);
            const pad = makeMesh(`plinth_cradle_pad_${idx + 1}`, cradlePadGeo, matTrim);
            pad.position.set(0, bodyBotY - 0.004 * S, cz);
            animGroup.add(stanchion, pad);
        }
        cradleGeo.dispose();
        cradlePadGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'transceiver_plaque_bezel',
            makeRoundedBox(0.38 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6),
            matCollar
        ));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_tx_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10151E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.glow;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = pal.glow;
            ctx2d.fillRect(24, 28, 14, h - 56);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText(pal.specTitle, 56, 74, w - 80);
            ctx2d.fillStyle = '#9FB0C4';
            ctx2d.font = '26px monospace';
            ctx2d.fillText(pal.specSub, 56, 120, w - 80);
        }, {
            width: 512, height: 150,
            dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
            nightEmissive: pal.glow, nightEmissiveIntensity: 1.15
        });
        mountSurfaceDecal('transceiver_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    } else {
        const padGeo = makeRoundedBox(0.08 * S, 0.026 * S, 0.11 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pad = makeMesh(`chassis_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matTrim);
                pad.position.set(sx * L.bodyW * 0.34, 0.013 * S, sz * L.bodyD * 0.32);
                animGroup.add(pad);
            }
        }
        padGeo.dispose();
    }

    // ---- 2. Main Die-Cast Transceiver Chassis & Front EMI Collar ----
    const mainChassis = markNamedPart(makeMesh(
        'transceiver_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.028 * S, 3, roleProfile.smoothness)),
        matChassis
    ));
    mainChassis.position.set(0, L.bodyCenterY, 0);
    animGroup.add(mainChassis);

    const frontCollar = markNamedPart(makeMesh(
        'transceiver_front_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, L.bodyH + 0.022 * S, L.collarD, 0.022 * S, 3, 2.55)),
        matCollar
    ));
    frontCollar.position.set(0, L.bodyCenterY, bodyFrontZ - L.collarD * 0.42);
    animGroup.add(frontCollar);

    // EMI spring-finger shielding strips along collar perimeter
    const emiFingerGeo = makeRoundedBox(0.028 * S, 0.014 * S, 0.065 * S, 0.004 * S, 2, 2.3);
    for (let i = 0; i < 4; i++) {
        const fx = (-0.34 + i * 0.226) * L.bodyW;
        const fingerTop = makeMesh(`emi_finger_top_${i + 1}`, emiFingerGeo, matGold);
        fingerTop.position.set(fx, bodyTopY + 0.014 * S, bodyFrontZ - L.collarD * 0.48);
        const fingerBot = makeMesh(`emi_finger_bot_${i + 1}`, emiFingerGeo, matGold);
        fingerBot.position.set(fx, bodyBotY - 0.014 * S, bodyFrontZ - L.collarD * 0.48);
        animGroup.add(fingerTop, fingerBot);
    }
    emiFingerGeo.dispose();

    // Recessed side grip channels (+X and -X)
    const sideRecessL = makeMesh(
        'chassis_side_recess_l',
        makeRecessedPanel(0.036 * S, L.bodyH * 0.56, L.bodyD * 0.56, 0.018 * S, 0.020 * S, 0.005 * S, { upAxis: '+x' }),
        matTrim
    );
    sideRecessL.position.set(L.bodyW * 0.5 - 0.008 * S, L.bodyCenterY, -0.04 * S);
    const sideRecessR = makeMesh(
        'chassis_side_recess_r',
        makeRecessedPanel(0.036 * S, L.bodyH * 0.56, L.bodyD * 0.56, 0.018 * S, 0.020 * S, 0.005 * S, { upAxis: '-x' }),
        matTrim
    );
    sideRecessR.position.set(-L.bodyW * 0.5 + 0.008 * S, L.bodyCenterY, -0.04 * S);
    animGroup.add(sideRecessL, sideRecessR);

    // ---- 3. Front Duplex LC Optical Ports, Ceramic Ferrules, Lenses & LED Bar ----
    const collarFrontZ = bodyFrontZ + L.collarD * 0.08;
    const portBay = markNamedPart(makeMesh(
        'duplex_lc_bay',
        makeRecessedPanel(L.bodyW * 0.78, L.bodyH * 0.62, 0.052 * S, 0.024 * S, 0.034 * S, 0.006 * S, { face: '+z' }),
        matTrim
    ));
    portBay.position.set(0, L.bodyCenterY + 0.012 * S, collarFrontZ - 0.012 * S);
    animGroup.add(portBay);

    const shroudGeo = makeRecessedPanel(0.115 * S, 0.105 * S, 0.044 * S, 0.016 * S, 0.028 * S, 0.004 * S, { face: '+z' });
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rFerrule, 0], [L.rFerrule, 0.038 * S], [L.rFerrule * 0.68, 0.044 * S], [0, 0.044 * S]
    ], 14);
    const lensGeo = makeLatheProfile([
        [0, 0], [L.rLens, 0], [L.rLens, 0.014 * S], [L.rLens * 0.72, 0.020 * S], [0, 0.022 * S]
    ], 12);
    const laserTipGeo = new THREE.SphereGeometry(L.rLens * 0.58, 10, 8);

    const portCenterY = L.bodyCenterY + 0.012 * S;
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'tx' : 'rx';
        const px = sx * 0.082 * S;
        const shroud = markNamedPart(makeMesh(`lc_port_shroud_${tag}`, shroudGeo, matCollar));
        shroud.position.set(px, portCenterY, collarFrontZ + 0.004 * S);

        const ferrule = makeMesh(`lc_ferrule_${tag}`, ferruleGeo, matCeramic);
        ferrule.rotation.x = Math.PI * 0.5;
        ferrule.position.set(px, portCenterY, collarFrontZ - 0.014 * S);

        const laserTip = makeMesh(`lc_laser_core_${tag}`, laserTipGeo, matGlow, false);
        laserTip.position.set(px, portCenterY, collarFrontZ + 0.016 * S);

        const lens = makeMesh(`lc_optical_lens_${tag}`, lensGeo, matGlass, false);
        lens.rotation.x = Math.PI * 0.5;
        lens.position.set(px, portCenterY, collarFrontZ + 0.018 * S);

        animGroup.add(shroud, ferrule, laserTip, lens);
    }
    shroudGeo.dispose();
    ferruleGeo.dispose();
    lensGeo.dispose();
    laserTipGeo.dispose();

    // Front Link Status LED Pill
    const statusLed = markNamedPart(makeMesh(
        'front_status_led',
        makeRoundedBox(0.11 * S, 0.018 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matGlow,
        false
    ));
    statusLed.position.set(0, bodyTopY - 0.012 * S, collarFrontZ + 0.006 * S);
    animGroup.add(statusLed);

    // ---- 4. Articulated Color-Coded Bail Latch (Zeroed Rest Pose) ----
    const latchPivot = markNamedPart(mountPivotAtLocal(
        'latch_pivot',
        animGroup,
        [0, bodyBotY + 0.018 * S, collarFrontZ + 0.008 * S],
        { role: 'hinge_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 95] } }
    ));
    const openRad = latchOpen * (Math.PI * 0.44);
    const latchOffset = makeOffsetGroup(latchPivot, 'latch_offset', { rot: [openRad, 0, 0] });

    const knuckle = makeMesh(
        'latch_hinge_knuckle',
        makeRoundedBox(L.bodyW * 0.62, 0.028 * S, 0.028 * S, 0.008 * S, 2, 2.4),
        matCollar
    );
    latchOffset.add(knuckle);

    const bailHalfW = L.bodyW * 0.38;
    const bailTopY = L.bodyH * 0.72;
    const bailFwdZ = 0.042 * S;
    const bailGeo = makeTaperedTube(
        [
            [-bailHalfW, 0, 0],
            [-bailHalfW, bailTopY * 0.55, bailFwdZ * 0.75],
            [-bailHalfW * 0.86, bailTopY, bailFwdZ],
            [0, bailTopY + 0.012 * S, bailFwdZ + 0.016 * S],
            [bailHalfW * 0.86, bailTopY, bailFwdZ],
            [bailHalfW, bailTopY * 0.55, bailFwdZ * 0.75],
            [bailHalfW, 0, 0]
        ],
        [0.014 * S, 0.015 * S, 0.016 * S, 0.019 * S, 0.016 * S, 0.015 * S, 0.014 * S],
        24,
        10,
        { profile: 'strap', aspect: 0.65, widthHint: [0, 0, 1] }
    );
    const bailBar = markNamedPart(makeMesh('latch_bail_bar', bailGeo, matLatch));
    latchOffset.add(bailBar);

    const pullTab = markNamedPart(makeMesh(
        'latch_pull_tab',
        makeRoundedBox(0.15 * S, 0.042 * S, 0.036 * S, 0.010 * S, 2, 2.5),
        matLatch
    ));
    pullTab.position.set(0, bailTopY + 0.014 * S, bailFwdZ + 0.022 * S);
    latchOffset.add(pullTab);

    const ribGeo = makeRoundedBox(0.11 * S, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.2);
    for (const ry of [-0.010, 0, 0.010]) {
        const rib = makeMesh(`latch_grip_rib_${ry === 0 ? 'mid' : (ry > 0 ? 'top' : 'bot')}`, ribGeo, matTrim);
        rib.position.set(0, bailTopY + 0.014 * S + ry * S, bailFwdZ + 0.039 * S);
        latchOffset.add(rib);
    }
    ribGeo.dispose();

    // ---- 5. Dorsal Optical Core Window, Spec Label Decal & Heatsink Cooling Fins ----
    const windowZ = bodyFrontZ - L.collarD - 0.11 * S;
    const optWindowFrame = markNamedPart(makeMesh(
        'dorsal_core_window_frame',
        makeRecessedPanel(0.14 * S, 0.028 * S, 0.12 * S, 0.018 * S, 0.020 * S, 0.005 * S, { upAxis: '+y' }),
        matCollar
    ));
    optWindowFrame.position.set(0, bodyTopY + 0.005 * S, windowZ);
    const optWindowGlass = makeMesh(
        'dorsal_core_window_glass',
        makeRoundedBox(0.104 * S, 0.010 * S, 0.084 * S, 0.003 * S, 2, 2.4),
        matGlass,
        false
    );
    optWindowGlass.position.set(0, bodyTopY + 0.016 * S, windowZ);
    animGroup.add(optWindowFrame, optWindowGlass);

    const corePivot = markNamedPart(mountPivotAtLocal(
        'core_pivot',
        animGroup,
        [0, bodyTopY + 0.004 * S, windowZ],
        { role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 } }
    ));
    corePivot.add(makeMesh(
        'optical_resonator_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))),
        matGlow,
        false
    ));

    // Top Spec Label Decal (positioned cleanly between optical window and rear heatsink section)
    const labelCenterZ = finCount > 0 ? (windowZ - 0.19 * S) : -0.06 * S;
    const labelLenZ = finCount > 0 ? 0.22 * S : Math.min(0.42 * S, L.bodyD * 0.42);
    const matTopLabel = makeCanvasDecal('mat_tx_top_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.labelAccent;
        ctx2d.fillRect(0, 0, w, 44);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('OPENPOLY OPTICS · MSA', 20, 31, w - 40);
        ctx2d.fillStyle = '#18202B';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText(pal.specTitle, 20, 102, w - 40);
        ctx2d.fillStyle = '#4B5563';
        ctx2d.font = '24px monospace';
        ctx2d.fillText(pal.specSub, 20, 142, w - 40);
        ctx2d.fillText('CLASS 1 LASER · 21CFR', 20, 178, w - 40);
        ctx2d.fillStyle = '#111827';
        for (let b = 0; b < 28; b++) {
            const bw = (b % 3 === 0) ? 8 : 4;
            ctx2d.fillRect(22 + b * 15, 202, bw, 36);
        }
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.02 });
    mountSurfaceDecal('transceiver_spec_label', mainChassis, matTopLabel, [L.bodyW * 0.78, labelLenZ], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, -labelCenterZ],
        parent: animGroup
    });

    // Optional Dorsal Heatsink Cooling Fins (structure knob adds/removes meshes)
    if (finCount > 0) {
        const finZoneStartZ = bodyRearZ + 0.08 * S;
        const finZoneEndZ = labelCenterZ - labelLenZ * 0.5 - 0.045 * S;
        const finSpanZ = Math.max(0.14 * S, finZoneEndZ - finZoneStartZ);
        const finBase = markNamedPart(makeMesh(
            'heatsink_base_plate',
            makeRoundedBox(L.bodyW * 0.84, 0.018 * S, finSpanZ + 0.04 * S, 0.005 * S, 2, 2.4),
            matCollar
        ));
        const finMidZ = (finZoneStartZ + finZoneEndZ) * 0.5;
        finBase.position.set(0, bodyTopY + 0.006 * S, finMidZ);
        animGroup.add(finBase);

        const finThickZ = Math.min(0.018 * S, (finSpanZ / Math.max(1, finCount)) * 0.46);
        const finGeo = makeRoundedBox(L.bodyW * 0.80, 0.056 * S, finThickZ, 0.004 * S, 2, 2.3);
        for (let i = 0; i < finCount; i++) {
            const u = finCount === 1 ? 0.5 : i / (finCount - 1);
            const fz = finZoneStartZ + u * finSpanZ;
            const fin = makeMesh(`heatsink_fin_${i + 1}`, finGeo, matCollar);
            fin.position.set(0, bodyTopY + 0.036 * S, fz);
            animGroup.add(fin);
        }
        finGeo.dispose();
    }

    // Corner Torx Fasteners on Top Chassis Deck
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rFastener, 0], [L.rFastener, 0.010 * S], [L.rFastener * 0.72, 0.014 * S], [0, 0.014 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`chassis_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matGold);
            bolt.position.set(sx * L.bodyW * 0.42, bodyTopY - 0.002 * S, sz * (L.bodyD * 0.44 - 0.04 * S));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- 6. Rear Stepped Shroud & Gold-Finger PCB Edge Connector (-Z) ----
    const rearShroud = markNamedPart(makeMesh(
        'transceiver_rear_shroud',
        makeRoundedBox(L.bodyW * 0.88, L.bodyH * 0.78, 0.09 * S, 0.018 * S, 2, 2.5),
        matCollar
    ));
    rearShroud.position.set(0, L.bodyCenterY, bodyRearZ - 0.028 * S);
    animGroup.add(rearShroud);

    const pcbTongue = markNamedPart(makeMesh(
        'pcb_edge_connector',
        makeRoundedBox(L.pcbW, L.pcbH, L.pcbD, 0.006 * S, 2, 2.4),
        matPcb
    ));
    pcbTongue.position.set(0, L.bodyCenterY - 0.014 * S, bodyRearZ - L.pcbD * 0.5 - 0.015 * S);
    animGroup.add(pcbTongue);

    // Dual-sided Gold-Finger Contact Pads (6 top + 6 bottom, stepped clear of PCB surface)
    const padContactGeo = makeRoundedBox(0.024 * S, 0.008 * S, L.pcbD * 0.66, 0.002 * S, 1, 2.2);
    const pcbCenterZ = bodyRearZ - L.pcbD * 0.5 - 0.025 * S;
    for (let i = 0; i < 6; i++) {
        const px = (-0.38 + i * 0.152) * L.pcbW;
        const padTop = makeMesh(`gold_finger_top_${i + 1}`, padContactGeo, matGold);
        padTop.position.set(px, L.bodyCenterY - 0.014 * S + L.pcbH * 0.5 + 0.003 * S, pcbCenterZ);
        const padBot = makeMesh(`gold_finger_bot_${i + 1}`, padContactGeo, matGold);
        padBot.position.set(px, L.bodyCenterY - 0.014 * S - L.pcbH * 0.5 - 0.003 * S, pcbCenterZ);
        animGroup.add(padTop, padBot);
    }
    padContactGeo.dispose();

    // Rear Alignment Guide Rails
    const railGeo = makeRoundedBox(0.032 * S, L.bodyH * 0.52, L.pcbD * 0.78, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`rear_guide_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim);
        rail.position.set(sx * (L.pcbW * 0.5 + 0.022 * S), L.bodyCenterY, bodyRearZ - L.pcbD * 0.36);
        animGroup.add(rail);
    }
    railGeo.dispose();

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, bodyTopY + (finCount > 0 ? 0.16 : 0.12) * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('optical_port_tx', animGroup, [-0.082 * S, portCenterY, collarFrontZ + 0.022 * S], [0, 0, 0], {
        accepts: ['pipe_port', 'vfx_muzzle']
    });
    addSocket('optical_port_rx', animGroup, [0.082 * S, portCenterY, collarFrontZ + 0.022 * S], [0, 0, 0], {
        accepts: ['pipe_port', 'vfx_muzzle']
    });

    addAutoCollider([mainChassis, frontCollar, rearShroud, pcbTongue], {
        name: 'col_transceiver_body', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    if (plinthMesh) {
        addAutoCollider(plinthMesh, {
            name: 'col_showcase_plinth', type: 'box', parentNode: animGroup, layer: 'prop'
        });
    }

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