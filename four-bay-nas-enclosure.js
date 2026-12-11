// Asset: four_bay_nas_enclosure | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Four-bay hot-swap desktop NAS enclosure with prismatic drive caddies, OLED telemetry pod, and dual rear cooling fans.

export const meta = {
    id: 'four_bay_nas_enclosure',
    name: 'Four-Bay NAS Enclosure',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hot_swap_bays', 'desktop_storage', 'status_telemetry', 'surface_placement'],
    sceneTags: ['nas', 'server', 'storage', 'office', 'tech', 'hardware', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'anodized_graphite', options: ['anodized_graphite', 'silver_pro', 'cobalt_rack'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisDepth: { type: 'number', group: 'proportion', default: 0.38, min: 0.32, max: 0.46, step: 0.02 },
        hasTopDisplay: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Graphite Pro NAS', values: { colorway: 'anodized_graphite', accentColor: '', chassisDepth: 0.38, hasTopDisplay: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Silver Node', values: { colorway: 'silver_pro', accentColor: '', chassisDepth: 0.32, hasTopDisplay: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Extended Cobalt Array', values: { colorway: 'cobalt_rack', accentColor: '', chassisDepth: 0.46, hasTopDisplay: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'anodized_graphite', accentColor: '#00E5FF', chassisDepth: 0.40, hasTopDisplay: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Headless Silver Service', values: { colorway: 'silver_pro', accentColor: '#FF9E2C', chassisDepth: 0.36, hasTopDisplay: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['network_switch_8port', 'desktop_ups_battery', 'external_nvme_dock', 'workstation_monitor_arm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['anodized_graphite', 'silver_pro', 'cobalt_rack'], 'anodized_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisDepth = clamp(options.chassisDepth, 0.32, 0.46, 0.38);
    const hasTopDisplay = options.hasTopDisplay !== undefined ? Boolean(options.hasTopDisplay) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisDepth, hasTopDisplay, openAmount, nightMode, scale: S });

    const PALETTES = {
        anodized_graphite: { shell: '#3C424D', trim: '#23272F', metal: '#B8C4D0', rubber: '#1B1E24', pcb: '#245842', led: '#00E5FF', power: '#3FB950' },
        silver_pro: { shell: '#C5CDD6', trim: '#343A44', metal: '#DCE4EC', rubber: '#22262E', pcb: '#286048', led: '#2F6FD6', power: '#FF9E2C' },
        cobalt_rack: { shell: '#2C4268', trim: '#1E2430', metal: '#B8C4D0', rubber: '#181B22', pcb: '#1E523E', led: '#00E5FF', power: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.anodized_graphite;
    const ledHex = resolveHex(accentColor, pal.led);
    const powerHex = resolveHex(accentColor, pal.power);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const chassisW = 0.44 * S;
    const chassisH = 0.30 * S;
    const chassisD = chassisDepth * S;
    const footH = 0.022 * S;
    const rearCoreD = chassisD * 0.56;
    const frontBayD = chassisD * 0.46;
    const bayRecessD = frontBayD - 0.018 * S;
    const ctrlColW = 0.072 * S;
    const bayGap = 0.007 * S;
    const bayAreaW = chassisW - 0.058 * S - ctrlColW;
    const bayW = (bayAreaW - bayGap * 3) / 4;
    const bayH = chassisH - 0.064 * S;
    const bayD = bayRecessD - 0.012 * S;

    const L = strictLayout({
        S, chassisW, chassisH, chassisD, footH, rearCoreD, frontBayD, bayRecessD,
        ctrlColW, bayAreaW, bayW, bayH, bayD, bayGap,
        trayStroke: Math.min(0.16 * S, bayD * 0.92),
        rFoot: 0.026 * S, rFan: 0.056 * S, rLock: 0.007 * S, rBtn: 0.014 * S, rScrew: 0.0045 * S,
        oledW: 0.16 * S, oledH: 0.058 * S, oledD: 0.036 * S
    });

    const matShell = makeMat('mat_nas_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_nas_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_nas_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_nas_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.90, metalness: 0.02, microKind: 'rubber'
    });
    const matPcb = makeMat('mat_nas_pcb', 'secondary_trim', {
        color: pal.pcb, roughness: 0.52, metalness: 0.14
    });
    const matGlass = makeMat('mat_nas_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_nas_led', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.06,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35, nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPowerLed = makeMat('mat_nas_power_led', 'emissive_core', {
        color: powerHex, roughness: 0.12, metalness: 0.06,
        emissive: powerHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: powerHex, dayEmissiveIntensity: 0.30, nightEmissive: powerHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBrandDecal = makeCanvasDecal('mat_nas_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = ledHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('NAS-400', w * 0.5, h * 0.48, w - 36);
        ctx2d.fillStyle = ledHex;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('4-BAY RAID', w * 0.5, h * 0.78, w - 36);
    }, { width: 256, height: 160, roughness: 0.32, metalness: 0.10 });

    const matRearSpecDecal = makeCanvasDecal('mat_nas_rear_spec', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6E7A8A';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('MODEL: DXP-4800 PRO', 24, 46, w - 48);
        ctx2d.fillStyle = '#9BA8B8';
        ctx2d.font = '22px monospace';
        ctx2d.fillText('DC 12V 8A | DUAL 10GbE | PCIe', 24, 86, w - 48);
        ctx2d.fillStyle = '#EEF5FB';
        for (let i = 0; i < 18; i++) {
            const bw = (i % 3 === 0) ? 8 : 4;
            ctx2d.fillRect(24 + i * 16, 102, bw, 36);
        }
    }, { width: 512, height: 160, roughness: 0.45, metalness: 0.08 });

    const matOledDecal = makeCanvasDecal('mat_nas_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A1018';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = ledHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = ledHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('RAID-5 OK', 26, 62, w * 0.56);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('48.0 TB', w - 26, 62, w * 0.36);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(26, 86, w * 0.62, 18);
        ctx2d.fillStyle = '#233042';
        ctx2d.fillRect(26 + w * 0.62, 86, w - 52 - w * 0.62, 18);
        ctx2d.fillStyle = '#A8C4DC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('36C  10GbE  4/4 SYNC', 26, 138, w - 52);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.16, metalness: 0.05,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.32, nightEmissive: ledHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.anodized_graphite;
        const g = rHex(applied.accentColor, p.led);
        const pw = rHex(applied.accentColor, p.power);
        if (matByName.mat_nas_shell) matByName.mat_nas_shell.color.set(p.shell);
        if (matByName.mat_nas_trim) matByName.mat_nas_trim.color.set(p.trim);
        if (matByName.mat_nas_metal) matByName.mat_nas_metal.color.set(p.metal);
        if (matByName.mat_nas_led) {
            matByName.mat_nas_led.color.set(g);
            setDayEmissive(matByName.mat_nas_led, g, 0.35);
            setNightEmissive(matByName.mat_nas_led, g, 1.55);
        }
        if (matByName.mat_nas_power_led) {
            matByName.mat_nas_power_led.color.set(pw);
            setDayEmissive(matByName.mat_nas_power_led, pw, 0.30);
            setNightEmissive(matByName.mat_nas_power_led, pw, 1.45);
        }
        if (matByName.mat_nas_oled_decal) {
            setDayEmissive(matByName.mat_nas_oled_decal, g, 0.32);
            setNightEmissive(matByName.mat_nas_oled_decal, g, 1.35);
        }
    });

    const chassisY = L.footH + L.chassisH * 0.5;
    const smooth = roleProfile.smoothness;

    // 1. Anti-vibration rubber feet + aluminum collars
    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.65], [L.rFoot * 0.88, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 12);
    const footRingGeo = makeLatheProfile([[0, L.footH * 0.45], [L.rFoot * 1.06, L.footH * 0.45], [L.rFoot * 1.06, L.footH * 0.88], [0, L.footH * 0.88]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.chassisW * 0.5 - 0.056 * S);
            const fz = sz * (L.chassisD * 0.5 - 0.056 * S);
            const foot = markNamedPart(makeMesh(`nas_foot_${tag}`, footGeo, matRubber));
            foot.position.set(fx, 0, fz);
            const ring = makeMesh(`nas_foot_collar_${tag}`, footRingGeo, matMetal);
            ring.position.set(fx, 0, fz);
            animGroup.add(foot, ring);
        }
    }
    footGeo.dispose();
    footRingGeo.dispose();

    // 2. Primary unibody chassis (rear core + hollow front bay housing + stepped top plate)
    const chassisRearCore = markNamedPart(makeMesh(
        'nas_chassis_rear_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.rearCoreD, 0.022 * S, 3, smooth)),
        matShell
    ));
    chassisRearCore.position.set(0, chassisY, -L.chassisD * 0.5 + L.rearCoreD * 0.5);
    animGroup.add(chassisRearCore);

    const frontCavity = markNamedPart(makeMesh(
        'nas_front_bay_cavity',
        makeRecessedPanel(L.chassisW - 0.016 * S, L.chassisH - 0.016 * S, L.frontBayD, 0.018 * S, L.bayRecessD, 0.007 * S, { upAxis: '+z' }),
        matTrim
    ));
    frontCavity.position.set(0, chassisY, L.chassisD * 0.5 - L.frontBayD * 0.5);
    animGroup.add(frontCavity);

    const outerFrontBezel = makeMesh(
        'nas_outer_front_collar',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.chassisW, L.chassisH, 0.036 * S, 0.020 * S, 0.030 * S, 0.008 * S, { upAxis: '+z' })),
        matShell
    );
    outerFrontBezel.position.set(0, chassisY, L.chassisD * 0.5 - 0.018 * S + 0.004 * S);
    animGroup.add(outerFrontBezel);

    // Top brushed deck lid + corner screws
    const topDeckH = 0.012 * S;
    const topDeck = markNamedPart(makeMesh(
        'nas_top_deck_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.036 * S, topDeckH, L.chassisD - 0.044 * S, 0.006 * S, 2, smooth)),
        matShell
    ));
    topDeck.position.set(0, L.footH + L.chassisH + topDeckH * 0.5 - 0.003 * S, -0.004 * S);
    animGroup.add(topDeck);

    const screwGeo = makeLatheProfile([[0, 0], [L.rScrew, 0], [L.rScrew, 0.004 * S], [0, 0.004 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const screw = makeMesh(`nas_top_screw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matMetal);
            screw.position.set(sx * (L.chassisW * 0.5 - 0.038 * S), L.footH + L.chassisH + topDeckH - 0.004 * S, sz * (L.chassisD * 0.5 - 0.042 * S));
            animGroup.add(screw);
        }
    }

    // Side ventilation louvers (+X / -X)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideVent = markNamedPart(makeMesh(
            `nas_side_vent_${tag}`,
            makeRecessedPanel(0.016 * S, L.chassisH * 0.44, L.chassisD * 0.46, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        ));
        sideVent.position.set(sgn * (L.chassisW * 0.5 - 0.002 * S), chassisY - 0.014 * S, -0.02 * S);
        animGroup.add(sideVent);

        for (let r = 0; r < 3; r++) {
            const rib = makeMesh(
                `nas_side_rib_${tag}_${r + 1}`,
                makeRoundedBox(0.008 * S, 0.008 * S, L.chassisD * 0.40, 0.003 * S, 1, 2.5),
                matMetal
            );
            rib.position.set(sgn * (L.chassisW * 0.5 + 0.003 * S), chassisY - 0.044 * S + r * 0.030 * S, -0.02 * S);
            animGroup.add(rib);
        }
    }

    // 3. Asymmetric Front-Right Control Column (Power button, status LEDs, front USB, brand badge)
    const ctrlX = L.chassisW * 0.5 - 0.026 * S - L.ctrlColW * 0.5;
    const ctrlFrontZ = L.chassisD * 0.5 - 0.004 * S;
    const ctrlPanel = markNamedPart(makeMesh(
        'nas_front_control_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlColW - 0.008 * S, L.bayH, 0.022 * S, 0.006 * S, 2, smooth)),
        matTrim
    ));
    ctrlPanel.position.set(ctrlX, chassisY, ctrlFrontZ - 0.010 * S);
    animGroup.add(ctrlPanel);

    mountSurfaceDecal('nas_front_brand_badge', ctrlPanel, matBrandDecal, [L.ctrlColW * 0.78, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, L.bayH * 0.34], parent: animGroup
    });

    // Stacked system status LEDs (STATUS, LAN1, LAN2, DISK)
    const ledBarGeo = makeRoundedBox(0.022 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const sLed = makeMesh(`nas_status_led_${i + 1}`, ledBarGeo, i === 0 ? matPowerLed : matLed, false);
        sLed.position.set(ctrlX, chassisY + 0.028 * S - i * 0.016 * S, ctrlFrontZ + 0.003 * S);
        animGroup.add(sLed);
    }
    ledBarGeo.dispose();

    // Tactile Power Button + LED ring
    const pwrBtnGeo = makeLatheProfile([[0, 0], [L.rBtn, 0], [L.rBtn, 0.009 * S], [L.rBtn * 0.85, 0.012 * S], [0, 0.012 * S]], 12);
    const pwrBtn = markNamedPart(makeMesh('nas_power_button', pwrBtnGeo, matMetal));
    pwrBtn.rotation.x = Math.PI * 0.5;
    pwrBtn.position.set(ctrlX, chassisY - 0.048 * S, ctrlFrontZ + 0.001 * S);
    const pwrRing = makeMesh('nas_power_led_ring', new THREE.TorusGeometry(L.rBtn * 1.12, 0.0025 * S, 6, 16), matPowerLed, false);
    pwrRing.position.set(ctrlX, chassisY - 0.048 * S, ctrlFrontZ + 0.004 * S);
    animGroup.add(pwrBtn, pwrRing);
    pwrBtnGeo.dispose();

    // Front quick-copy USB-A & USB-C ports
    const frontUsbA = makeMesh('nas_front_usb_a', makeRoundedBox(0.016 * S, 0.009 * S, 0.008 * S, 0.002 * S, 1, 2.5), matMetal);
    frontUsbA.position.set(ctrlX, chassisY - 0.082 * S, ctrlFrontZ + 0.002 * S);
    const frontUsbC = makeMesh('nas_front_usb_c', makeRoundedBox(0.014 * S, 0.006 * S, 0.008 * S, 0.0025 * S, 1, 2.5), matMetal);
    frontUsbC.position.set(ctrlX, chassisY - 0.098 * S, ctrlFrontZ + 0.002 * S);
    animGroup.add(frontUsbA, frontUsbC);

    // 4. Four Articulated Hot-Swap Drive Bays (Prismatic Slide + Sculpted 3.5" HDD inside)
    const bayLeftEdge = -L.chassisW * 0.5 + 0.028 * S;
    const lockGeo = makeLatheProfile([[0, 0], [L.rLock, 0], [L.rLock, 0.006 * S], [0, 0.006 * S]], 10);
    const baySlideRatios = [1.0, 0.35, 0.0, 0.0];
    let bay1Off = null;

    for (let i = 0; i < 4; i++) {
        const bayIdx = i + 1;
        const bx = bayLeftEdge + L.bayW * 0.5 + i * (L.bayW + L.bayGap);
        const slideRatio = openAmount * baySlideRatios[i];

        const bayPivot = markNamedPart(mountPivotAtLocal(`drawer_bay_${bayIdx}_pivot`, animGroup, [bx, chassisY, L.chassisD * 0.5 - 0.008 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: slideRatio
        }));
        const bayOff = makeOffsetGroup(bayPivot, `drawer_bay_${bayIdx}_offset`, { pos: [0, 0, slideRatio * L.trayStroke] });
        if (i === 0) bay1Off = bayOff;

        // Upward-opening caddy sled + internal 3.5" HDD + green PCB underside
        const sled = makeMesh(
            `nas_bay_${bayIdx}_sled`,
            makeRecessedPanel(L.bayW - 0.008 * S, L.bayH - 0.016 * S, L.bayD, 0.006 * S, L.bayH * 0.65, 0.003 * S, { upAxis: '+y' }),
            matTrim
        );
        sled.position.set(0, 0, -L.bayD * 0.5 - 0.006 * S);

        const hddBody = makeMesh(
            `nas_bay_${bayIdx}_hdd`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.020 * S, L.bayH - 0.032 * S, L.bayD - 0.022 * S, 0.005 * S, 2, 2.5)),
            matMetal
        );
        hddBody.position.set(0, 0.004 * S, -L.bayD * 0.5 - 0.008 * S);

        const hddPcb = makeMesh(
            `nas_bay_${bayIdx}_pcb`,
            makeRoundedBox(L.bayW - 0.026 * S, 0.006 * S, L.bayD * 0.62, 0.002 * S, 1, 2.5),
            matPcb
        );
        hddPcb.position.set(0, -L.bayH * 0.42, -L.bayD * 0.48);

        // Front faceplate bezel
        const faceplate = markNamedPart(makeMesh(
            `nas_bay_${bayIdx}_faceplate`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.002 * S, L.bayH, 0.020 * S, 0.006 * S, 2, smooth)),
            matTrim
        ));
        faceplate.position.set(0, 0, 0);

        // Brushed aluminum vertical pull-latch + release tab
        const latch = makeMesh(
            `nas_bay_${bayIdx}_latch`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.34, L.bayH * 0.66, 0.012 * S, 0.004 * S, 2, 2.5)),
            matMetal
        );
        latch.position.set(0, -0.010 * S, 0.012 * S);

        const thumbTab = makeMesh(
            `nas_bay_${bayIdx}_thumb_tab`,
            makeRoundedBox(L.bayW * 0.42, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.5),
            matShell
        );
        thumbTab.position.set(0, -L.bayH * 0.36, 0.017 * S);

        // Key-lock cylinder & per-bay activity LED
        const keyLock = makeMesh(`nas_bay_${bayIdx}_lock`, lockGeo, matMetal);
        keyLock.rotation.x = Math.PI * 0.5;
        keyLock.position.set(0, L.bayH * 0.36, 0.008 * S);

        const bayLed = makeMesh(
            `nas_bay_${bayIdx}_led`,
            makeRoundedBox(L.bayW * 0.36, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.5),
            matLed,
            false
        );
        bayLed.position.set(0, L.bayH * 0.27, 0.011 * S);

        bayOff.add(sled, hddBody, hddPcb, faceplate, latch, thumbTab, keyLock, bayLed);
    }
    lockGeo.dispose();

    // 5. Optional Top OLED Telemetry Pod + Rear Top Carry Rail (Structure Knob)
    let topStackY = L.footH + L.chassisH + topDeckH - 0.003 * S;
    if (hasTopDisplay) {
        const oledGroup = makeGroup('nas_oled_pod_group');
        oledGroup.position.set(-0.04 * S, topStackY + L.oledH * 0.42, L.chassisD * 0.5 - 0.095 * S);
        oledGroup.rotation.x = -0.34;
        animGroup.add(oledGroup);

        const oledHousing = markNamedPart(makeMesh(
            'nas_oled_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(L.oledW, L.oledH, L.oledD, 0.009 * S, 2, smooth)),
            matTrim
        ));
        oledGroup.add(oledHousing);

        mountSurfaceDecal('nas_oled_screen', oledHousing, matOledDecal, [L.oledW * 0.86, L.oledH * 0.72], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: oledGroup
        });

        const oledGlass = makeMesh(
            'nas_oled_glass',
            makeRoundedBox(L.oledW * 0.90, L.oledH * 0.78, 0.004 * S, 0.002 * S, 1, 2.5),
            matGlass,
            false
        );
        oledGlass.position.set(0, 0, L.oledD * 0.5 + 0.007 * S);
        oledGroup.add(oledGlass);

        // Low-profile brushed aluminum rear top handle bar
        const railY = topStackY + 0.032 * S;
        const railZ = -L.chassisD * 0.5 + 0.068 * S;
        const railSpan = L.chassisW * 0.34;
        makeStrutBetween('nas_top_rail_post_l', [railSpan, topStackY - 0.006 * S, railZ], [railSpan, railY, railZ], 0.008 * S, matMetal, { parent: animGroup });
        makeStrutBetween('nas_top_rail_post_r', [-railSpan, topStackY - 0.006 * S, railZ], [-railSpan, railY, railZ], 0.008 * S, matMetal, { parent: animGroup });
        makeStrutBetween('nas_top_rail_bar', [-railSpan - 0.006 * S, railY, railZ], [railSpan + 0.006 * S, railY, railZ], 0.009 * S, matMetal, { parent: animGroup });
    }

    // 6. Rear Exhaust Fans, Dual 10GbE I/O Shield & Spec Plate (-Z Back 3/4 Detail)
    const rearZ = -L.chassisD * 0.5;
    const fanZoneY = chassisY + 0.036 * S;
    const rearFanBay = markNamedPart(makeMesh(
        'nas_rear_fan_bay',
        makeRecessedPanel(L.chassisW - 0.064 * S, L.chassisH * 0.52, 0.024 * S, 0.016 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }),
        matTrim
    ));
    rearFanBay.position.set(0, fanZoneY, rearZ + 0.006 * S);
    animGroup.add(rearFanBay);

    const fanHubGeo = makeLatheProfile([[0, 0], [L.rFan * 0.32, 0], [L.rFan * 0.32, 0.014 * S], [0, 0.014 * S]], 10);
    const bladeGeo = makeRoundedBox(L.rFan * 0.68, 0.016 * S, 0.004 * S, 0.0015 * S, 1, 2.5);
    const grilleOuterGeo = new THREE.TorusGeometry(L.rFan * 1.04, 0.0035 * S, 6, 20);
    const grilleInnerGeo = new THREE.TorusGeometry(L.rFan * 0.58, 0.0025 * S, 6, 16);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * (L.chassisW * 0.21);
        const fanPivot = markNamedPart(mountPivotAtLocal(`fan_${tag}_pivot`, animGroup, [fx, fanZoneY, rearZ - 0.002 * S], {
            role: 'cooling_fan', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 140, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const hub = makeMesh(`nas_fan_${tag}_hub`, fanHubGeo, matShell);
        hub.rotation.x = Math.PI * 0.5;
        hub.position.set(0, 0, -0.007 * S);
        fanPivot.add(hub);

        for (let b = 0; b < 5; b++) {
            const ang = (b / 5) * Math.PI * 2;
            const blade = makeMesh(`nas_fan_${tag}_blade_${b + 1}`, bladeGeo, matTrim);
            blade.position.set(Math.cos(ang) * L.rFan * 0.54, Math.sin(ang) * L.rFan * 0.54, 0);
            blade.rotation.set(0.38, 0, ang);
            fanPivot.add(blade);
        }

        const guardOuter = makeMesh(`nas_fan_${tag}_guard_outer`, grilleOuterGeo, matMetal);
        guardOuter.position.set(fx, fanZoneY, rearZ - 0.008 * S);
        const guardInner = makeMesh(`nas_fan_${tag}_guard_inner`, grilleInnerGeo, matMetal);
        guardInner.position.set(fx, fanZoneY, rearZ - 0.008 * S);
        animGroup.add(guardOuter, guardInner);

        for (const cx of [-1, 1]) {
            for (const cy of [-1, 1]) {
                const fScrew = makeMesh(`nas_fan_${tag}_screw_${cx > 0 ? 'l' : 'r'}_${cy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
                fScrew.rotation.x = -Math.PI * 0.5;
                fScrew.position.set(fx + cx * L.rFan * 0.88, fanZoneY + cy * L.rFan * 0.88, rearZ - 0.006 * S);
                animGroup.add(fScrew);
            }
        }
    }
    fanHubGeo.dispose();
    bladeGeo.dispose();
    grilleOuterGeo.dispose();
    grilleInnerGeo.dispose();
    screwGeo.dispose();

    // Rear I/O Shield + Dual 10GbE RJ45 + USB + DC Power Jack + Spec Label
    const ioY = L.footH + 0.056 * S;
    const ioPlate = markNamedPart(makeMesh(
        'nas_rear_io_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.072 * S, 0.068 * S, 0.014 * S, 0.004 * S, 2, smooth)),
        matTrim
    ));
    ioPlate.position.set(0, ioY, rearZ - 0.002 * S);
    animGroup.add(ioPlate);

    const rj45Geo = makeRoundedBox(0.022 * S, 0.019 * S, 0.010 * S, 0.0025 * S, 1, 2.5);
    for (let p = 0; p < 2; p++) {
        const px = -L.chassisW * 0.30 + p * 0.032 * S;
        const rj45 = makeMesh(`nas_rear_10gbe_${p + 1}`, rj45Geo, matMetal);
        rj45.position.set(px, ioY + 0.006 * S, rearZ - 0.009 * S);
        const linkLed = makeMesh(`nas_rear_lan_led_${p + 1}`, makeRoundedBox(0.006 * S, 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.5), matPowerLed, false);
        linkLed.position.set(px + 0.007 * S, ioY + 0.017 * S, rearZ - 0.010 * S);
        animGroup.add(rj45, linkLed);
    }
    rj45Geo.dispose();

    const dcJackGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.012 * S], [0.007 * S, 0.012 * S], [0, 0.012 * S]], 10);
    const dcJack = makeMesh('nas_rear_dc_jack', dcJackGeo, matMetal);
    dcJack.rotation.x = -Math.PI * 0.5;
    dcJack.position.set(-L.chassisW * 0.14, ioY + 0.004 * S, rearZ - 0.005 * S);
    animGroup.add(dcJack);
    dcJackGeo.dispose();

    mountSurfaceDecal('nas_rear_spec_label', ioPlate, matRearSpecDecal, [0.14 * S, 0.044 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [-0.07 * S, 0], parent: animGroup
    });

    // 7. Sockets & Analytical Colliders
    addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (bay1Off) {
        addSocket('interior_socket', bay1Off, [0, 0, -L.bayD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addSocket('slot_1', animGroup, [-L.chassisW * 0.30, ioY + 0.006 * S, rearZ - 0.014 * S], [0, Math.PI, 0], { accepts: ['pipe_port', 'vfx_status'] });
    addSocket('slot_2', animGroup, [-L.chassisW * 0.30 + 0.032 * S, ioY + 0.006 * S, rearZ - 0.014 * S], [0, Math.PI, 0], { accepts: ['pipe_port', 'vfx_status'] });

    addAutoCollider([chassisRearCore, frontCavity], { name: 'col_nas_chassis', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (bay1Off) {
        addAutoCollider(bay1Off, { name: 'col_nas_bay1', type: 'box', parentNode: bay1Off, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}