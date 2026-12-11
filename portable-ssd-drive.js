// Asset: portable_ssd_drive | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Rugged CNC-anodized portable NVMe SSD drive with heatsink backplate, USB-C bay, carabiner loop, and optional showcase cradle.
export const meta = {
    id: 'portable_ssd_drive',
    name: 'Rugged Portable SSD Drive',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product'],
    sceneTags: ['ssd', 'storage', 'hardware', 'tech', 'ecommerce', 'product', 'minimal', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'graphite_pro', options: ['graphite_pro', 'titanium_silver', 'obsidian_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 0.22, min: 0.18, max: 0.28, step: 0.02 },
        hasProtectiveBumper: { type: 'boolean', group: 'structure', default: true },
        hasShowcaseStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Graphite Pro Docked',
            values: { colorway: 'graphite_pro', accentColor: '', bodyThickness: 0.22, hasProtectiveBumper: true, hasShowcaseStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Bare Aluminum',
            values: { colorway: 'titanium_silver', accentColor: '', bodyThickness: 0.18, hasProtectiveBumper: false, hasShowcaseStand: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Rugged Field Armor',
            values: { colorway: 'obsidian_orange', accentColor: '', bodyThickness: 0.28, hasProtectiveBumper: true, hasShowcaseStand: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Active Transfer',
            values: { colorway: 'graphite_pro', accentColor: '#00E5FF', bodyThickness: 0.24, hasProtectiveBumper: true, hasShowcaseStand: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Studio Silver Cradle',
            values: { colorway: 'titanium_silver', accentColor: '#FF9E2C', bodyThickness: 0.20, hasProtectiveBumper: false, hasShowcaseStand: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['usb_c_docking_hub', 'studio_wireless_headphones', 'mechanical_macro_keypad', 'portable_power_bank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['graphite_pro', 'titanium_silver', 'obsidian_orange'], 'graphite_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyThickness = clamp(options.bodyThickness, 0.18, 0.28, 0.22);
    const hasProtectiveBumper = options.hasProtectiveBumper !== undefined ? Boolean(options.hasProtectiveBumper) : true;
    const hasShowcaseStand = options.hasShowcaseStand !== undefined ? Boolean(options.hasShowcaseStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, hasProtectiveBumper, hasShowcaseStand, nightMode, scale: S });

    const PALETTES = {
        graphite_pro: { body: '#3B424D', hardware: '#B8C4D0', rubber: '#22262E', accent: '#2F6FD6', glow: '#00E5FF', glass: '#6FB4D8' },
        titanium_silver: { body: '#C6CDD6', hardware: '#DFE6EE', rubber: '#2C313A', accent: '#D4A24C', glow: '#3FB950', glass: '#8FD3F4' },
        obsidian_orange: { body: '#2B3038', hardware: '#9CA6B2', rubber: '#1D2026', accent: '#E86A28', glow: '#FF9E2C', glass: '#7FA8C4' }
    };
    const pal = PALETTES[colorway] || PALETTES.graphite_pro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        bodyW: 0.64 * S,
        bodyH: 0.98 * S,
        bodyD: bodyThickness * S,
        plinthW: 0.88 * S,
        plinthH: 0.12 * S,
        plinthD: 0.60 * S,
        footH: 0.026 * S,
        bumperPad: hasProtectiveBumper ? 0.044 * S : 0,
        standLiftY: hasShowcaseStand ? 0.175 * S : 0.022 * S,
        rLanyard: 0.056 * S,
        rScrew: 0.016 * S,
        smooth: roleProfile.smoothness || 2.55
    });

    const bodyCenterY = L.standLiftY + L.bumperPad + L.bodyH * 0.5;

    const matBody = makeMat('mat_ssd_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.35, microKind: 'metal'
    });
    const matHardware = makeMat('mat_ssd_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_ssd_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_ssd_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.72
    });
    const matGlass = makeMat('mat_ssd_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_ssd_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.graphite_pro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ssd_body) matByName.mat_ssd_body.color.set(p.body);
        if (matByName.mat_ssd_hardware) matByName.mat_ssd_hardware.color.set(p.hardware);
        if (matByName.mat_ssd_rubber) matByName.mat_ssd_rubber.color.set(p.rubber);
        if (matByName.mat_ssd_accent) matByName.mat_ssd_accent.color.set(p.accent);
        if (matByName.mat_ssd_glass) matByName.mat_ssd_glass.color.set(p.glass);
        if (matByName.mat_ssd_led) {
            matByName.mat_ssd_led.color.set(g);
            setDayEmissive(matByName.mat_ssd_led, g, 0.35);
            setNightEmissive(matByName.mat_ssd_led, g, 1.55);
        }
    });

    const ssdGroup = makeGroup('ssd_drive_assembly');
    ssdGroup.position.set(0, bodyCenterY, 0);
    animGroup.add(ssdGroup);

    const chassis = markNamedPart(makeMesh(
        'ssd_chassis_core',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.048 * S, 3, 2.6),
        matBody
    ));
    ssdGroup.add(chassis);

    const frontBezel = markNamedPart(makeMesh(
        'ssd_front_bezel_frame',
        makeRecessedPanel(L.bodyW * 0.84, L.bodyH * 0.82, 0.036 * S, 0.030 * S, 0.022 * S, 0.006 * S),
        matRubber
    ));
    frontBezel.position.set(0, 0.02 * S, L.bodyD * 0.5 + 0.012 * S);
    ssdGroup.add(frontBezel);

    const frontPlate = markNamedPart(makeMesh(
        'ssd_front_faceplate',
        makeRoundedBox(L.bodyW * 0.72, L.bodyH * 0.68, 0.018 * S, 0.014 * S, 2, L.smooth),
        matBody
    ));
    frontPlate.position.set(0, 0.04 * S, L.bodyD * 0.5 + 0.013 * S);
    ssdGroup.add(frontPlate);

    const glassStrip = makeMesh(
        'ssd_front_glass_visor',
        makeRoundedBox(L.bodyW * 0.68, 0.095 * S, 0.012 * S, 0.006 * S, 2, 2.5),
        matGlass,
        false
    );
    glassStrip.position.set(0, -L.bodyH * 0.31, L.bodyD * 0.5 + 0.020 * S);
    ssdGroup.add(glassStrip);

    const matBrandDecal = makeCanvasDecal('mat_ssd_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(46, 52, 110, 14);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('NVMe PRO', 46, 148, w - 92);
        ctx2d.fillStyle = '#9BA7B8';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('PORTABLE SOLID STATE', 46, 198, w - 92);
        ctx2d.fillStyle = '#242B36';
        ctx2d.fillRect(46, 240, w - 92, 118);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.fillText('4 TB', 72, 322, 190);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('3800 MB/s', 274, 294, 180);
        ctx2d.fillStyle = '#8A96A8';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('USB4 · IP67', 274, 334, 180);
        ctx2d.fillStyle = '#2A313D';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(46 + i * 72, 410, 52, 44);
        }
    }, { width: 512, height: 512, transparent: false, roughness: 0.32, metalness: 0.15 });
    mountSurfaceDecal('ssd_brand_decal', frontPlate, matBrandDecal, [L.bodyW * 0.64, L.bodyH * 0.60], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: ssdGroup
    });

    const ledBezel = makeMesh(
        'ssd_status_led_bezel',
        makeRoundedBox(0.24 * S, 0.044 * S, 0.022 * S, 0.010 * S, 2, L.smooth),
        matHardware
    );
    ledBezel.position.set(0, -L.bodyH * 0.31, L.bodyD * 0.5 + 0.008 * S);
    ssdGroup.add(ledBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ssdGroup, [0, -L.bodyH * 0.31, L.bodyD * 0.5 + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0.0015 * S, bobHz: 1.0 }
    }));
    const ledBar = markNamedPart(makeMesh(
        'ssd_status_led_bar',
        makeRoundedBox(0.18 * S, 0.018 * S, 0.014 * S, 0.006 * S, 2, 2.4),
        matLed,
        false
    ));
    corePivot.add(ledBar);

    const topCap = makeMesh('ssd_top_chamfer_cap', makeRoundedBox(L.bodyW * 0.86, 0.036 * S, L.bodyD * 0.86, 0.012 * S, 2, L.smooth), matHardware);
    topCap.position.set(0, L.bodyH * 0.5 + 0.006 * S, 0);
    const botCap = makeMesh('ssd_bot_chamfer_cap', makeRoundedBox(L.bodyW * 0.86, 0.036 * S, L.bodyD * 0.86, 0.012 * S, 2, L.smooth), matHardware);
    botCap.position.set(0, -L.bodyH * 0.5 - 0.006 * S, 0);
    ssdGroup.add(topCap, botCap);

    const portBay = markNamedPart(makeMesh(
        'ssd_usbc_port_bay',
        makeRecessedPanel(0.17 * S, 0.032 * S, 0.088 * S, 0.018 * S, 0.018 * S, 0.004 * S, { upAxis: '-y' }),
        matRubber
    ));
    portBay.position.set(0, -L.bodyH * 0.5 - 0.012 * S, 0);
    const portCollar = makeMesh('ssd_usbc_port_collar', makeRoundedBox(0.115 * S, 0.022 * S, 0.044 * S, 0.010 * S, 2, 2.5), matHardware);
    portCollar.position.set(0, -L.bodyH * 0.5 - 0.016 * S, 0);
    const portTongue = makeMesh('ssd_usbc_port_tongue', makeRoundedBox(0.072 * S, 0.016 * S, 0.012 * S, 0.003 * S, 2, 2.2), matAccent);
    portTongue.position.set(0, -L.bodyH * 0.5 - 0.018 * S, 0);
    ssdGroup.add(portBay, portCollar, portTongue);

    const rearBay = markNamedPart(makeMesh(
        'ssd_rear_heatsink_bay',
        makeRecessedPanel(L.bodyW * 0.80, L.bodyH * 0.50, 0.034 * S, 0.028 * S, 0.020 * S, 0.006 * S),
        matRubber
    ));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, 0.14 * S, -L.bodyD * 0.5 - 0.012 * S);
    ssdGroup.add(rearBay);

    const finGeo = makeRoundedBox(L.bodyW * 0.68, 0.032 * S, 0.022 * S, 0.007 * S, 2, L.smooth);
    for (let i = 0; i < 5; i++) {
        const fy = 0.30 * S - i * 0.082 * S;
        const fin = makeMesh(`ssd_heatsink_fin_${i + 1}`, finGeo, matHardware);
        fin.position.set(0, fy, -L.bodyD * 0.5 - 0.016 * S);
        ssdGroup.add(fin);
    }
    finGeo.dispose();

    const rearSpecPlate = markNamedPart(makeMesh(
        'ssd_rear_spec_plate',
        makeRoundedBox(L.bodyW * 0.72, 0.21 * S, 0.024 * S, 0.010 * S, 2, L.smooth),
        matRubber
    ));
    rearSpecPlate.position.set(0, -0.26 * S, -L.bodyD * 0.5 - 0.008 * S);
    ssdGroup.add(rearSpecPlate);

    const matRearDecal = makeCanvasDecal('mat_ssd_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#191D24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#525B6B';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#D5DDE6';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('MODEL OP-NVME-4T · 5V 3A', 28, 66, w - 56);
        ctx2d.fillStyle = '#8C96A6';
        ctx2d.font = '24px monospace';
        ctx2d.fillText('SN: OP3D-2026-9941-PRO', 28, 118, w - 56);
        ctx2d.fillStyle = pal.accent;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('CE  FC  RoHS  IP67', 28, 178, w - 56);
    }, { width: 512, height: 220, transparent: false, roughness: 0.42, metalness: 0.10 });
    mountSurfaceDecal('ssd_rear_spec_decal', rearSpecPlate, matRearDecal, [L.bodyW * 0.64, 0.17 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: ssdGroup
    });

    const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.014 * S, 6);
    screwGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`ssd_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matHardware);
            screw.position.set(sx * (L.bodyW * 0.41), sy * (L.bodyH * 0.43), -L.bodyD * 0.5 - 0.004 * S);
            ssdGroup.add(screw);
        }
        const gripInlay = makeMesh(
            `ssd_side_grip_bar_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.024 * S, L.bodyH * 0.64, L.bodyD * 0.58, 0.008 * S, 2, L.smooth),
            matRubber
        );
        gripInlay.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), 0, 0);
        ssdGroup.add(gripInlay);
    }
    screwGeo.dispose();

    const lanyardBridge = markNamedPart(makeMesh(
        'ssd_lanyard_eyelet_lug',
        makeRoundedBox(0.15 * S, 0.11 * S, L.bodyD * 0.52, 0.024 * S, 2, L.smooth),
        matAccent
    ));
    lanyardBridge.position.set(L.bodyW * 0.34, L.bodyH * 0.5 + 0.032 * S, 0);
    ssdGroup.add(lanyardBridge);

    const lanyardPivot = markNamedPart(mountPivotAtLocal('lanyard_ring_pivot', ssdGroup, [L.bodyW * 0.34, L.bodyH * 0.5 + 0.068 * S, 0], {
        role: 'hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 45] }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rLanyard, 0.013 * S, 8, 20);
    const lanyardRing = markNamedPart(makeMesh('ssd_lanyard_ring', ringGeo, matHardware));
    lanyardRing.position.set(0, L.rLanyard * 0.82, 0);
    lanyardPivot.add(lanyardRing);
    ringGeo.dispose();

    const padGeo = makeRoundedBox(0.085 * S, 0.024 * S, 0.075 * S, 0.008 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`ssd_bot_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * (L.bodyW * 0.34), -L.bodyH * 0.5 - 0.016 * S, sz * (L.bodyD * 0.28));
            ssdGroup.add(pad);
        }
    }
    padGeo.dispose();

    if (hasProtectiveBumper) {
        const sideBumperGeo = makeRoundedBox(0.064 * S, L.bodyH * 0.90, L.bodyD + 0.034 * S, 0.022 * S, 2, L.smooth);
        const ribGeo = makeRoundedBox(0.026 * S, 0.042 * S, L.bodyD * 0.62, 0.008 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            const sb = markNamedPart(makeMesh(`ssd_bumper_rail_${sx > 0 ? 'l' : 'r'}`, sideBumperGeo, matRubber));
            sb.position.set(sx * (L.bodyW * 0.5 + 0.016 * S), 0, 0);
            ssdGroup.add(sb);
            for (const ry of [-0.22, 0, 0.22]) {
                const rib = makeMesh(`ssd_bumper_rib_${sx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : ry < 0 ? 'b' : 'm'}`, ribGeo, matAccent);
                rib.position.set(sx * (L.bodyW * 0.5 + 0.044 * S), ry * S, 0);
                ssdGroup.add(rib);
            }
        }
        sideBumperGeo.dispose();
        ribGeo.dispose();

        const cornerGeo = makeRoundedBox(0.13 * S, 0.13 * S, L.bodyD + 0.046 * S, 0.032 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const corner = makeMesh(`ssd_bumper_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matRubber);
                corner.position.set(sx * (L.bodyW * 0.45), sy * (L.bodyH * 0.45), 0);
                ssdGroup.add(corner);
            }
        }
        cornerGeo.dispose();
    }

    if (hasShowcaseStand) {
        const plinth = markNamedPart(makeMesh(
            'ssd_stand_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6),
            matRubber
        ));
        plinth.position.set(0, L.footH + L.plinthH * 0.5 - 0.008 * S, 0);
        animGroup.add(plinth);

        const standFootGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.010 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`ssd_stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, standFootGeo, matHardware);
                foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        standFootGeo.dispose();

        const plinthTopY = L.footH + L.plinthH - 0.008 * S;
        const cradleBed = markNamedPart(makeMesh(
            'ssd_stand_cradle_bed',
            makeRoundedBox(L.bodyW + L.bumperPad * 2 + 0.08 * S, 0.095 * S, L.bodyD + 0.11 * S, 0.022 * S, 2, 2.5),
            matHardware
        ));
        cradleBed.position.set(0, plinthTopY + 0.036 * S, 0);
        animGroup.add(cradleBed);

        const dockPlug = makeMesh('ssd_stand_usbc_dock', makeRoundedBox(0.13 * S, 0.068 * S, 0.064 * S, 0.012 * S, 2, L.smooth), matAccent);
        dockPlug.position.set(0, plinthTopY + 0.072 * S, 0);
        animGroup.add(dockPlug);

        makeStrutBetween(
            'ssd_stand_back_spine',
            [0, plinthTopY - 0.005 * S, -L.plinthD * 0.34],
            [0, bodyCenterY + 0.02 * S, -L.bodyD * 0.5 + 0.01 * S],
            [0.044 * S, 0.032 * S],
            matHardware,
            { embed: 0.020 * S, parent: animGroup }
        );

        const plaqueHousing = markNamedPart(makeMesh(
            'ssd_stand_plaque_bezel',
            makeRoundedBox(0.42 * S, 0.086 * S, 0.042 * S, 0.010 * S, 2, 2.6),
            matHardware
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaqueDecal = makeCanvasDecal('mat_ssd_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11151D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('NVMe 4TB · USB4', 32, 74, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('40 Gbps · IP67 RUGGED', 32, 124, w - 64);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
        });
        mountSurfaceDecal('ssd_stand_plaque_face', plaqueHousing, matPlaqueDecal, [0.36 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const topY = bodyCenterY + L.bodyH * 0.5 + 0.16 * S;
    addSocket('label_anchor', animGroup, [0, topY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(ssdGroup, { name: 'col_ssd_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasShowcaseStand) {
        addAutoCollider(animGroup, { name: 'col_ssd_showcase_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });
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