// Asset: space_power_bank | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'space_power_bank',
    name: 'Orbital Ion Space Power Bank',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'orbital_power_bank'],
    sceneTags: ['space', 'power_bank', 'battery', 'scifi', 'gadget', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'orbital_titanium', 'mars_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        hasSolarWings: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lunar White Orbital Pack', values: { colorway: 'lunar_white', accentColor: '', extrudeDepth: 0.24, hasSolarWings: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Titanium Cell', values: { colorway: 'orbital_titanium', accentColor: '', extrudeDepth: 0.18, hasSolarWings: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Expedition Mars Rig', values: { colorway: 'mars_orange', accentColor: '', extrudeDepth: 0.32, hasSolarWings: true, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Core', values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', extrudeDepth: 0.24, hasSolarWings: true, hasPedestal: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Docked Mars Monolith', values: { colorway: 'mars_orange', accentColor: '#FF9E2C', extrudeDepth: 0.26, hasSolarWings: false, hasPedestal: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_charging_dock', 'eva_solar_charger', 'smart_telemetry_watch', 'zero_g_earbuds_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'orbital_titanium', 'mars_orange'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.18, 0.32, 0.24);
    const hasSolarWings = options.hasSolarWings !== undefined ? Boolean(options.hasSolarWings) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasSolarWings, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        lunar_white: { shell: '#E6ECF2', metal: '#9AA8B8', bumper: '#242A34', grip: '#343D4B', glow: '#00E5FF', wing: '#1B2E4B' },
        orbital_titanium: { shell: '#5C6674', metal: '#B8C4D0', bumper: '#1F242D', grip: '#2D3440', glow: '#38BDF8', wing: '#162840' },
        mars_orange: { shell: '#D96B27', metal: '#C9B38C', bumper: '#292421', grip: '#3C332E', glow: '#FF9E2C', wing: '#232B3A' }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.14 * S : 0;
    const baseOffsetY = hasPedestal ? plinthH + 0.02 * S : 0.024 * S;
    const bodyW = 0.54 * S;
    const bodyH = 0.84 * S;
    const bodyD = extrudeDepth * S;
    const capH = 0.075 * S;
    const bodyCenterY = baseOffsetY + capH + bodyH * 0.5;
    const topCapY = baseOffsetY + capH + bodyH + capH * 0.5;
    const topY = topCapY + capH * 0.5;

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.58 * S,
        baseOffsetY,
        bodyW,
        bodyH,
        bodyD,
        capH,
        capW: bodyW + 0.024 * S,
        capD: bodyD + 0.024 * S,
        bodyCenterY,
        botCapY: baseOffsetY + capH * 0.5,
        topCapY,
        topY,
        coreY: bodyCenterY + bodyH * 0.22,
        coreW: bodyW * 0.68,
        coreH: bodyH * 0.30,
        oledY: bodyCenterY - bodyH * 0.13,
        oledW: bodyW * 0.66,
        oledH: bodyH * 0.20,
        portY: bodyCenterY - bodyH * 0.36,
        portW: bodyW * 0.64,
        portH: bodyH * 0.11,
        wingW: 0.38 * S,
        wingH: bodyH * 0.68,
        wingD: 0.028 * S,
        wingY: bodyCenterY + 0.02 * S,
        rCore: 0.064 * S,
        rRing: 0.090 * S,
        rMag: 0.135 * S,
        rBtn: 0.026 * S,
        rRivet: 0.015 * S,
        rHandle: 0.020 * S
    });

    const matShell = makeMat('mat_pb_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_pb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBumper = makeMat('mat_pb_bumper', 'secondary_trim', {
        color: pal.bumper, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_pb_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.08, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_pb_glass', 'glass_clear', {
        color: '#A9E2F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_pb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pb_shell) matByName.mat_pb_shell.color.set(p.shell);
        if (matByName.mat_pb_metal) matByName.mat_pb_metal.color.set(p.metal);
        if (matByName.mat_pb_bumper) matByName.mat_pb_bumper.color.set(p.bumper);
        if (matByName.mat_pb_grip) matByName.mat_pb_grip.color.set(p.grip);
        if (matByName.mat_pb_glow) {
            matByName.mat_pb_glow.color.set(g);
            setDayEmissive(matByName.mat_pb_glow, g, 0.35);
            setNightEmissive(matByName.mat_pb_glow, g, 1.45);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matBumper
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const dockPad = makeMesh(
            'powerbank_dock_pad',
            makeRoundedBox(L.capW + 0.05 * S, 0.028 * S, L.capD + 0.05 * S, 0.012 * S, 2, roleProfile.smoothness),
            matMetal
        );
        dockPad.position.set(0, L.plinthH + 0.010 * S, 0);
        animGroup.add(dockPad);

        const dockRingGeo = new THREE.TorusGeometry(L.capW * 0.42, 0.009 * S, 8, 28);
        const dockRing = makeMesh('powerbank_dock_ring', dockRingGeo, matGlow, false);
        dockRing.rotation.x = Math.PI * 0.5;
        dockRing.position.set(0, L.plinthH + 0.024 * S, 0);
        animGroup.add(dockRing);
        dockRingGeo.dispose();

        const plinthFootGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, plinthFootGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.38), 0.012 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        plinthFootGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_pb_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.fillText('ORBIT-CELL 240W', 36, h * 0.48, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('EVA SOLID-STATE BANK', 36, h * 0.78, w - 72);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    } else {
        const footGeo = makeRoundedBox(0.10 * S, 0.028 * S, 0.08 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`powerbank_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.bodyW * 0.34), 0.014 * S, sz * (L.bodyD * 0.30));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();
    }

    const body = markNamedPart(makeMesh(
        'powerbank_body',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.062 * S, 3, 2.6),
        matShell
    ));
    body.position.set(0, L.bodyCenterY, 0);
    animGroup.add(body);

    const capGeo = makeRoundedBox(L.capW, L.capH, L.capD, 0.026 * S, 3, 2.55);
    const botCap = markNamedPart(makeMesh('powerbank_cap_bot', capGeo, matBumper));
    botCap.position.set(0, L.botCapY, 0);
    const topCap = markNamedPart(makeMesh('powerbank_cap_top', capGeo, matBumper));
    topCap.position.set(0, L.topCapY, 0);
    animGroup.add(botCap, topCap);
    capGeo.dispose();

    const trimRingGeo = makeRoundedBox(L.capW - 0.010 * S, 0.018 * S, L.capD - 0.010 * S, 0.008 * S, 2, roleProfile.smoothness);
    const botTrim = makeMesh('powerbank_trim_bot', trimRingGeo, matMetal);
    botTrim.position.set(0, L.botCapY + L.capH * 0.5 + 0.004 * S, 0);
    const topTrim = makeMesh('powerbank_trim_top', trimRingGeo, matMetal);
    topTrim.position.set(0, L.topCapY - L.capH * 0.5 - 0.004 * S, 0);
    animGroup.add(botTrim, topTrim);
    trimRingGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const gripRail = makeMesh(
            `powerbank_grip_${tag}`,
            makeRoundedBox(0.036 * S, L.bodyH * 0.78, L.bodyD * 0.72, 0.012 * S, 2, roleProfile.smoothness),
            matGrip
        );
        gripRail.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyCenterY, 0);
        animGroup.add(gripRail);

        const sideVent = makeMesh(
            `powerbank_vent_${tag}`,
            makeRecessedPanel(0.032 * S, L.bodyH * 0.42, L.bodyD * 0.48, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matBumper
        );
        sideVent.position.set(sx * (L.bodyW * 0.5 + 0.018 * S), L.bodyCenterY + 0.04 * S, 0);
        animGroup.add(sideVent);
    }

    const coreBay = markNamedPart(makeMesh(
        'powerbank_core_bay',
        makeRecessedPanel(L.coreW, L.coreH, 0.056 * S, 0.032 * S, 0.034 * S, 0.008 * S),
        matBumper
    ));
    coreBay.position.set(0, L.coreY, L.bodyD * 0.5 + 0.008 * S);
    animGroup.add(coreBay);

    const coreZ = L.bodyD * 0.5 + 0.016 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    }));
    const coreCrystal = makeMesh(
        'powerbank_core_crystal',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))),
        matGlow,
        false
    );
    coreCrystal.scale.set(0.85, 1.30, 0.75);
    corePivot.add(coreCrystal);

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, coreZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.008 * S, 8, 24);
    const orbitRing = makeMesh('powerbank_core_ring', ringGeo, matMetal);
    orbitRing.rotation.set(0.45, 0, 0.25);
    ringPivot.add(orbitRing);
    ringGeo.dispose();

    const coilGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, L.coreH * 0.62, 8);
    for (const sx of [-1, 1]) {
        const coil = makeMesh(`powerbank_core_coil_${sx > 0 ? 'l' : 'r'}`, coilGeo, matMetal);
        coil.position.set(sx * (L.coreW * 0.32), L.coreY, L.bodyD * 0.5 + 0.012 * S);
        animGroup.add(coil);
    }
    coilGeo.dispose();

    const coreGlass = makeMesh(
        'powerbank_core_glass',
        makeRoundedBox(L.coreW * 0.86, L.coreH * 0.80, 0.014 * S, 0.006 * S, 2, 2.5),
        matGlass,
        false
    );
    coreGlass.position.set(0, L.coreY, L.bodyD * 0.5 + 0.036 * S);
    animGroup.add(coreGlass);

    const oledHousing = markNamedPart(makeMesh(
        'powerbank_oled_housing',
        makeRoundedBox(L.oledW, L.oledH, 0.034 * S, 0.012 * S, 2, 2.6),
        matBumper
    ));
    oledHousing.position.set(0, L.oledY, L.bodyD * 0.5 + 0.008 * S);
    animGroup.add(oledHousing);

    const matOled = makeCanvasDecal('mat_pb_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1018';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8F4FF';
        ctx2d.font = 'bold 58px monospace';
        ctx2d.fillText('98%', 34, 92, 180);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('240W · 88.4V', 228, 72, 250);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('SOLAR MPPT ACTIVE', 228, 108, 250);
        const segCount = 8;
        const barW = (w - 84 - (segCount - 1) * 10) / segCount;
        for (let i = 0; i < segCount; i++) {
            ctx2d.fillStyle = i < 7 ? glowHex : '#1E293B';
            ctx2d.fillRect(42 + i * (barW + 10), 152, barW, 56);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('powerbank_oled_screen', oledHousing, matOled, [L.oledW * 0.88, L.oledH * 0.82], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const portBay = markNamedPart(makeMesh(
        'powerbank_port_bay',
        makeRecessedPanel(L.portW, L.portH, 0.036 * S, 0.018 * S, 0.016 * S, 0.005 * S),
        matBumper
    ));
    portBay.position.set(0, L.portY, L.bodyD * 0.5 + 0.006 * S);
    animGroup.add(portBay);

    const usbcGeo = makeRoundedBox(0.054 * S, 0.024 * S, 0.020 * S, 0.007 * S, 2, 2.4);
    for (const [idx, px] of [-0.10 * S, -0.02 * S].entries()) {
        const port = makeMesh(`powerbank_usbc_${idx + 1}`, usbcGeo, matMetal);
        port.position.set(px, L.portY, L.bodyD * 0.5 + 0.014 * S);
        animGroup.add(port);
    }
    usbcGeo.dispose();

    const dcPortGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.022 * S, 10);
    const dcPort = makeMesh('powerbank_dc_port', dcPortGeo, matMetal);
    dcPort.rotation.x = Math.PI * 0.5;
    dcPort.position.set(0.055 * S, L.portY, L.bodyD * 0.5 + 0.014 * S);
    animGroup.add(dcPort);
    dcPortGeo.dispose();

    const btnGeo = new THREE.CylinderGeometry(L.rBtn, L.rBtn, 0.020 * S, 12);
    const pwrBtn = makeMesh('powerbank_power_btn', btnGeo, matMetal);
    pwrBtn.rotation.x = Math.PI * 0.5;
    pwrBtn.position.set(0.118 * S, L.portY, L.bodyD * 0.5 + 0.016 * S);
    animGroup.add(pwrBtn);
    btnGeo.dispose();

    const btnLedGeo = new THREE.TorusGeometry(L.rBtn * 0.78, 0.004 * S, 6, 16);
    const btnLed = makeMesh('powerbank_btn_led', btnLedGeo, matGlow, false);
    btnLed.position.set(0.118 * S, L.portY, L.bodyD * 0.5 + 0.027 * S);
    animGroup.add(btnLed);
    btnLedGeo.dispose();

    const rearBay = makeMesh(
        'powerbank_rear_bay',
        makeRecessedPanel(L.bodyW * 0.72, L.bodyH * 0.56, 0.042 * S, 0.028 * S, 0.020 * S, 0.006 * S),
        matBumper
    );
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.bodyCenterY + 0.06 * S, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(rearBay);

    const magRingGeo = new THREE.TorusGeometry(L.rMag, 0.014 * S, 10, 28);
    const magRing = makeMesh('powerbank_mag_ring', magRingGeo, matMetal);
    magRing.position.set(0, L.bodyCenterY + 0.10 * S, -L.bodyD * 0.5 - 0.014 * S);
    animGroup.add(magRing);
    magRingGeo.dispose();

    const magBar = makeMesh(
        'powerbank_mag_align_bar',
        makeRoundedBox(0.026 * S, 0.075 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matMetal
    );
    magBar.position.set(0, L.bodyCenterY - 0.08 * S, -L.bodyD * 0.5 - 0.014 * S);
    animGroup.add(magBar);

    const rearSpecPlate = makeMesh(
        'powerbank_rear_spec_plate',
        makeRoundedBox(L.bodyW * 0.62, 0.14 * S, 0.022 * S, 0.008 * S, 2, 2.5),
        matGrip
    );
    rearSpecPlate.position.set(0, L.bodyCenterY - L.bodyH * 0.34, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(rearSpecPlate);

    const matRearSpec = makeCanvasDecal('mat_pb_rear_spec', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#64748B';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#CBD5E1';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('MODEL: OP3D-PB240', 30, 62, w - 60);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = '24px monospace';
        ctx2d.fillText('CAP: 40000mAh · IP68 RAD-HARD', 30, 114, w - 60);
    }, { width: 512, height: 160, transparent: false });
    mountSurfaceDecal('powerbank_rear_spec_decal', rearSpecPlate, matRearSpec, [L.bodyW * 0.54, 0.105 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const lugGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.072 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`powerbank_handle_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
        lug.position.set(sx * (L.bodyW * 0.32), L.topY + 0.018 * S, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const handlePts = [
        [-L.bodyW * 0.32, L.topY + 0.025 * S, 0],
        [-L.bodyW * 0.28, L.topY + 0.115 * S, 0],
        [0, L.topY + 0.135 * S, 0],
        [L.bodyW * 0.28, L.topY + 0.115 * S, 0],
        [L.bodyW * 0.32, L.topY + 0.025 * S, 0]
    ];
    const carryHandle = markNamedPart(makeMesh(
        'powerbank_carry_handle',
        makeTaperedTube(handlePts, L.rHandle, 18, 10, { profile: 'strap', aspect: 1.6, widthHint: [0, 0, 1] }),
        matMetal
    ));
    animGroup.add(carryHandle);

    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.016 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rivet = makeMesh(`powerbank_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
            rivet.rotation.x = Math.PI * 0.5;
            rivet.position.set(sx * (L.bodyW * 0.42), L.bodyCenterY + sy * (L.bodyH * 0.43), L.bodyD * 0.5 + 0.004 * S);
            animGroup.add(rivet);
        }
    }
    rivetGeo.dispose();

    if (hasSolarWings) {
        const matSolarCell = makeCanvasDecal('mat_pb_solar_cell', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.wing;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#60A5FA';
            ctx2d.lineWidth = 4;
            for (let gx = 1; gx < 4; gx++) {
                ctx2d.beginPath();
                ctx2d.moveTo((w / 4) * gx, 10);
                ctx2d.lineTo((w / 4) * gx, h - 10);
                ctx2d.stroke();
            }
            for (let gy = 1; gy < 8; gy++) {
                ctx2d.beginPath();
                ctx2d.moveTo(10, (h / 8) * gy);
                ctx2d.lineTo(w - 10, (h / 8) * gy);
                ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#CBD5E1';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
        }, { width: 256, height: 512, transparent: false, roughness: 0.16, metalness: 0.25 });

        const knuckleGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.095 * S, 10);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const wingPivot = markNamedPart(mountPivotAtLocal(
                `wing_${tag}_pivot`,
                animGroup,
                [sx * (L.bodyW * 0.5 + 0.024 * S), L.wingY, 0],
                { role: 'solar_wing', order: 'XYZ', axes: ['y'], limitsDeg: { y: sx > 0 ? [-85, 20] : [-20, 85] } }
            ));
            const wingOffset = makeOffsetGroup(wingPivot, `wing_${tag}_offset`, { rot: [0, sx * -0.18, 0] });

            const knuckle = makeMesh(`powerbank_wing_knuckle_${tag}`, knuckleGeo, matMetal);
            wingOffset.add(knuckle);

            const wingPanel = makeMesh(
                `powerbank_solar_wing_${tag}`,
                makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.010 * S, 2, roleProfile.smoothness),
                matBumper
            );
            wingPanel.position.set(sx * (L.wingW * 0.5 + 0.012 * S), 0, 0);
            wingOffset.add(wingPanel);

            mountSurfaceDecal(`powerbank_solar_cells_${tag}`, wingPanel, matSolarCell, [L.wingW * 0.86, L.wingH * 0.90], {
                face: '+z', surfaceOffset: 0.0045 * S, parent: wingOffset
            });
            mountSurfaceDecal(`powerbank_solar_cells_back_${tag}`, wingPanel, matSolarCell, [L.wingW * 0.86, L.wingH * 0.90], {
                face: '-z', surfaceOffset: 0.0045 * S, parent: wingOffset
            });
        }
        knuckleGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.topY + 0.20 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_powerbank_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}