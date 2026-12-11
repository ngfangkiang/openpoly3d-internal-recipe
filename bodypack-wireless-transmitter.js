// Asset: bodypack_wireless_transmitter | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Pro-Audio UHF Bodypack Wireless Transmitter with OLED Telemetry, SMA Antenna(s), LEMO Mic Jack, Spring Belt Clip & Optional Charging Dock.
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'bodypack_wireless_transmitter',
    name: 'Bodypack Wireless Transmitter',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'audio_transmitter', 'inspectable_product'],
    sceneTags: ['audio', 'transmitter', 'bodypack', 'wireless', 'broadcast', 'product', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_graphite', options: ['studio_graphite', 'titanium_silver', 'broadcast_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.03 },
        antennaStyle: { type: 'select', group: 'structure', default: 'whip_sma', options: ['whip_sma', 'stubby_uhf', 'dual_diversity'] },
        hasDockPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Studio Graphite Hero',
            values: { colorway: 'studio_graphite', accentColor: '', bodyThickness: 0.24, antennaStyle: 'whip_sma', hasDockPlinth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Titanium Portable',
            values: { colorway: 'titanium_silver', accentColor: '', bodyThickness: 0.18, antennaStyle: 'stubby_uhf', hasDockPlinth: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Dual-Diversity Broadcast Dock',
            values: { colorway: 'broadcast_cobalt', accentColor: '', bodyThickness: 0.30, antennaStyle: 'dual_diversity', hasDockPlinth: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Backstage Live RF Night',
            values: { colorway: 'studio_graphite', accentColor: '#00E5FF', bodyThickness: 0.24, antennaStyle: 'whip_sma', hasDockPlinth: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Dual-Whip Field Unit',
            values: { colorway: 'titanium_silver', accentColor: '#FF9E2C', bodyThickness: 0.21, antennaStyle: 'dual_diversity', hasDockPlinth: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['lavalier_condenser_mic', 'wireless_rack_receiver', 'studio_monitor_headphones', 'portable_field_recorder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, makeFaceted,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_graphite', 'titanium_silver', 'broadcast_cobalt'], 'studio_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyThickness = clamp(options.bodyThickness, 0.18, 0.30, 0.24);
    const antennaStyle = pick(options.antennaStyle, ['whip_sma', 'stubby_uhf', 'dual_diversity'], 'whip_sma');
    const hasDockPlinth = options.hasDockPlinth !== undefined ? Boolean(options.hasDockPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, antennaStyle, hasDockPlinth, nightMode, scale: S });

    const PALETTES = {
        studio_graphite: { chassis: '#3A414A', darkTrim: '#232830', grip: '#1D2128', metal: '#C4CDD6', brass: '#D4A24C', glow: '#00E5FF', mutePip: '#E04848' },
        titanium_silver: { chassis: '#B8C2CC', darkTrim: '#2E343D', grip: '#252A32', metal: '#DCE4EC', brass: '#D4A24C', glow: '#3FB950', mutePip: '#E8534A' },
        broadcast_cobalt: { chassis: '#2F6FD6', darkTrim: '#1F2633', grip: '#1A1F28', metal: '#C8D2DC', brass: '#D4A24C', glow: '#FF9E2C', mutePip: '#FF4B4B' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_graphite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const dockHVal = hasDockPlinth ? 0.16 * S : 0;
    const bodyBaseYVal = hasDockPlinth ? dockHVal - 0.015 * S : 0.022 * S;
    const bodyHVal = 0.72 * S;
    const bodyCenterYVal = bodyBaseYVal + bodyHVal * 0.5;
    const bodyTopYVal = bodyBaseYVal + bodyHVal;
    const antennaLenVal = antennaStyle === 'stubby_uhf' ? 0.22 * S : 0.44 * S;

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.16 * S,
        plinthD: 0.56 * S,
        bodyW: 0.54 * S,
        bodyH: bodyHVal,
        bodyD: bodyThickness * S,
        bodyBaseY: bodyBaseYVal,
        bodyCenterY: bodyCenterYVal,
        bodyTopY: bodyTopYVal,
        oledW: 0.40 * S,
        oledH: 0.25 * S,
        oledBezelD: 0.032 * S,
        oledY: bodyCenterYVal + 0.14 * S,
        rSma: 0.032 * S,
        rJack: 0.036 * S,
        rDial: 0.088 * S,
        rBtn: 0.028 * S,
        rLed: 0.016 * S,
        rScrew: 0.010 * S,
        rPin: 0.011 * S,
        antennaLen: antennaLenVal
    });

    const matChassis = makeMat('mat_bp_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.86, hdrClearcoat: 0.32, microKind: 'panel_lines'
    });
    const matDarkTrim = makeMat('mat_bp_dark_trim', 'secondary_trim', {
        color: pal.darkTrim, roughness: 0.52, metalness: 0.08
    });
    const matGrip = makeMat('mat_bp_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_bp_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_bp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMutePip = makeMat('mat_bp_mute_pip', 'cloth_accent', {
        color: pal.mutePip, roughness: 0.36, metalness: 0.08
    });
    const matGlass = makeMat('mat_bp_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matOledDecal = makeCanvasDecal('mat_bp_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1018';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('UHF CH12 · GRP 04', 28, 48, 300);

        // Battery indicator top-right
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w - 118, 22, 82, 34);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.fillRect(w - 36, 31, 8, 16);
        ctx2d.fillStyle = '#3FB950';
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(w - 110 + i * 17, 28, 12, 22);
        }

        // Main Frequency readout
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 76px monospace';
        ctx2d.fillText('548.250', 28, 152, 340);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('MHz', 382, 152, 95);

        // RF & AF telemetry bars
        ctx2d.fillStyle = '#9FB0C4';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('RF', 28, 214, 42);
        ctx2d.fillText('AF', 28, 260, 42);
        for (let i = 0; i < 12; i++) {
            ctx2d.fillStyle = i < 9 ? glowHex : '#232C3B';
            ctx2d.fillRect(78 + i * 31, 194, 23, 24);
            ctx2d.fillStyle = i < 7 ? '#3FB950' : (i < 9 ? '#FF9E2C' : '#232C3B');
            ctx2d.fillRect(78 + i * 31, 240, 23, 24);
        }

        ctx2d.fillStyle = '#9FB0C4';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('LOCKED · 10mW · 48kHz', 28, 296, 440);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.10, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matRearLabel = makeCanvasDecal('mat_bp_rear_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6E7A8A';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 32px monospace';
        ctx2d.fillText('TX-900 PRO DIGITAL', 28, 58, 456);
        ctx2d.fillStyle = '#9AA6B4';
        ctx2d.font = '22px monospace';
        ctx2d.fillText('BAND G50: 470-608 MHz', 28, 102, 456);
        ctx2d.fillText('INPUT: 3V AA x2 / LI-ION', 28, 138, 456);
        ctx2d.fillText('FCC ID: OP3D-TX900-UHF', 28, 174, 456);
        ctx2d.fillStyle = '#DCE4EC';
        for (let i = 0; i < 24; i++) {
            const bw = (i % 3 === 0) ? 8 : 4;
            ctx2d.fillRect(28 + i * 18, 196, bw, 36);
        }
    }, { width: 512, height: 256, transparent: false, roughness: 0.42, metalness: 0.06 });

    const matPlaque = makeCanvasDecal('mat_bp_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('TX-900 UHF', 34, 74, 444);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('SMART CHARGING DOCK', 34, 122, 444);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.18, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bp_chassis) matByName.mat_bp_chassis.color.set(p.chassis);
        if (matByName.mat_bp_dark_trim) matByName.mat_bp_dark_trim.color.set(p.darkTrim);
        if (matByName.mat_bp_grip) matByName.mat_bp_grip.color.set(p.grip);
        if (matByName.mat_bp_metal) matByName.mat_bp_metal.color.set(p.metal);
        if (matByName.mat_bp_mute_pip) matByName.mat_bp_mute_pip.color.set(p.mutePip);
        if (matByName.mat_bp_glow) {
            matByName.mat_bp_glow.color.set(g);
            setDayEmissive(matByName.mat_bp_glow, g, 0.35);
            setNightEmissive(matByName.mat_bp_glow, g, 1.50);
        }
        if (matByName.mat_bp_oled_decal) {
            setDayEmissive(matByName.mat_bp_oled_decal, g, 0.35);
            setNightEmissive(matByName.mat_bp_oled_decal, g, 1.25);
        }
        if (matByName.mat_bp_plaque_decal) {
            setDayEmissive(matByName.mat_bp_plaque_decal, g, 0.28);
            setNightEmissive(matByName.mat_bp_plaque_decal, g, 1.15);
        }
    });

    // ---- 1. Optional Charging Dock Plinth ----
    let dockPlinth = null;
    if (hasDockPlinth) {
        dockPlinth = markNamedPart(makeMesh('charging_dock_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matGrip));
        dockPlinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(dockPlinth);

        const dockTrimRing = makeMesh('charging_dock_trim_ring', makeRoundedBox(L.plinthW * 0.94, 0.022 * S, L.plinthD * 0.92, 0.012 * S, 2, 2.5), matDarkTrim);
        dockTrimRing.position.set(0, L.plinthH - 0.008 * S, 0);
        animGroup.add(dockTrimRing);

        const cradleWell = markNamedPart(makeMesh('charging_dock_cradle', makeRecessedPanel(L.bodyW + 0.06 * S, 0.045 * S, L.bodyD + 0.06 * S, 0.028 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' }), matDarkTrim));
        cradleWell.position.set(0, L.plinthH + 0.006 * S, 0);
        animGroup.add(cradleWell);

        const footGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Front Spec Plaque mounted cleanly onto plinth +Z face
        const plaqueHousing = markNamedPart(makeMesh('dock_plaque_bezel', makeRoundedBox(0.36 * S, 0.095 * S, 0.040 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, dockPlinth, '+z', 0.010 * S, [0, -0.004 * S, 0], animGroup);
        mountSurfaceDecal('dock_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.072 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        // Side charge indicator bars on dock front shoulders
        const barGeo = makeRoundedBox(0.08 * S, 0.016 * S, 0.020 * S, 0.006 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const chargeBar = makeMesh(`dock_charge_led_${sx > 0 ? 'l' : 'r'}`, barGeo, matGlow, false);
            chargeBar.position.set(sx * (L.plinthW * 0.34), L.plinthH * 0.56, L.plinthD * 0.5 - 0.004 * S);
            animGroup.add(chargeBar);
        }
        barGeo.dispose();

        // Rear USB-C / DC power port on dock back for BACK 3/4 detail
        const rearPortBezel = makeMesh('dock_rear_power_port', makeRecessedPanel(0.14 * S, 0.065 * S, 0.028 * S, 0.014 * S, 0.014 * S, 0.005 * S), matMetal);
        rearPortBezel.rotation.y = Math.PI;
        rearPortBezel.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.006 * S);
        animGroup.add(rearPortBezel);
    }

    // ---- 2. Main Bodypack Chassis & Side Rubber Bumpers ----
    const chassisMesh = markNamedPart(makeMesh('bodypack_chassis', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.058 * S, 3, roleProfile.smoothness), matChassis));
    chassisMesh.position.set(0, L.bodyCenterY, 0);
    animGroup.add(chassisMesh);

    const topDeck = markNamedPart(makeMesh('bodypack_top_deck', makeRoundedBox(L.bodyW * 0.88, 0.032 * S, L.bodyD * 0.86, 0.016 * S, 2, 2.5), matDarkTrim));
    topDeck.position.set(0, L.bodyTopY - 0.004 * S, 0);
    animGroup.add(topDeck);

    const botBumper = makeMesh('bodypack_bottom_bumper', makeRoundedBox(L.bodyW * 0.90, 0.036 * S, L.bodyD * 0.88, 0.016 * S, 2, 2.5), matGrip);
    botBumper.position.set(0, L.bodyBaseY + 0.008 * S, 0);
    animGroup.add(botBumper);

    if (!hasDockPlinth) {
        const bpFootGeo = makeRoundedBox(0.11 * S, 0.024 * S, L.bodyD * 0.62, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const bpFoot = makeMesh(`bodypack_foot_${sx > 0 ? 'l' : 'r'}`, bpFootGeo, matDarkTrim);
            bpFoot.position.set(sx * (L.bodyW * 0.30), 0.012 * S, 0);
            animGroup.add(bpFoot);
        }
        bpFootGeo.dispose();
    }

    // Sculpted side grip bumpers & tactile grip ribs
    const sideGripGeo = makeRoundedBox(0.038 * S, L.bodyH * 0.72, L.bodyD * 0.78, 0.014 * S, 2, 2.5);
    const sideRibGeo = makeRoundedBox(0.016 * S, 0.018 * S, L.bodyD * 0.64, 0.006 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const grip = markNamedPart(makeMesh(`bodypack_side_grip_${sideTag}`, sideGripGeo, matGrip));
        grip.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyCenterY - 0.02 * S, 0);
        animGroup.add(grip);
        for (let r = 0; r < 4; r++) {
            const rib = makeMesh(`bodypack_grip_rib_${sideTag}_${r + 1}`, sideRibGeo, matDarkTrim);
            rib.position.set(sx * (L.bodyW * 0.5 + 0.020 * S), L.bodyCenterY - 0.14 * S + r * 0.075 * S, 0);
            animGroup.add(rib);
        }
    }
    sideGripGeo.dispose();
    sideRibGeo.dispose();

    // ---- 3. Front Face (+Z): OLED Display, Controls & RF Core Beacon ----
    const oledBezel = markNamedPart(makeMesh('bodypack_oled_bezel', makeRecessedPanel(L.oledW, L.oledH, L.oledBezelD, 0.024 * S, 0.016 * S, 0.006 * S), matDarkTrim));
    oledBezel.position.set(0, L.oledY, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(oledBezel);

    const oledBacking = makeMesh('bodypack_oled_backing', makeRoundedBox(L.oledW - 0.044 * S, L.oledH - 0.044 * S, 0.012 * S, 0.004 * S, 2, 2.4), matDarkTrim);
    oledBacking.position.set(0, L.oledY, L.bodyD * 0.5 + 0.008 * S);
    animGroup.add(oledBacking);

    mountSurfaceDecal('bodypack_oled_display', oledBacking, matOledDecal, [L.oledW - 0.056 * S, L.oledH - 0.056 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Lower front D-pad navigation ring + center SET button
    const ctrlY = L.bodyCenterY - 0.16 * S;
    const dpadGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.012 * S], [L.rDial * 0.86, 0.024 * S], [L.rDial * 0.42, 0.022 * S], [0, 0.016 * S]
    ], 24);
    const dpadMesh = markNamedPart(makeMesh('bodypack_nav_ring', dpadGeo, matDarkTrim));
    dpadMesh.rotation.x = Math.PI * 0.5;
    dpadMesh.position.set(0, ctrlY, L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(dpadMesh);

    const setBtnGeo = makeLatheProfile([
        [0, 0], [L.rBtn * 1.15, 0], [L.rBtn * 1.15, 0.024 * S], [L.rBtn * 0.95, 0.032 * S], [0, 0.034 * S]
    ], 18);
    const setBtn = makeMesh('bodypack_set_button', setBtnGeo, matMetal);
    setBtn.rotation.x = Math.PI * 0.5;
    setBtn.position.set(0, ctrlY, L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(setBtn);

    // Side Power button (left) & IR Sync optical window (right)
    const sideBtnGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.024 * S, 0.010 * S, 2, 2.4);
    const powerBtn = makeMesh('bodypack_power_button', sideBtnGeo, matGrip);
    powerBtn.position.set(-0.165 * S, ctrlY, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(powerBtn);

    const irBezel = makeMesh('bodypack_ir_bezel', sideBtnGeo, matDarkTrim);
    irBezel.position.set(0.165 * S, ctrlY, L.bodyD * 0.5 + 0.002 * S);
    const irLens = makeMesh('bodypack_ir_lens', makeRoundedBox(0.052 * S, 0.030 * S, 0.012 * S, 0.006 * S, 2, 2.4), matGlass, false);
    irLens.position.set(0.165 * S, ctrlY, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(irBezel, irLens);
    sideBtnGeo.dispose();

    // Front RF Status Energy Core Beacon (registered as core_pivot with idleMotion)
    const ledY = L.oledY - L.oledH * 0.5 - 0.038 * S;
    const ledCollar = makeMesh('bodypack_rf_led_collar', makeLatheProfile([
        [0, 0], [L.rLed * 1.55, 0], [L.rLed * 1.55, 0.014 * S], [L.rLed * 1.25, 0.018 * S], [0, 0.018 * S]
    ], 16), matMetal);
    ledCollar.rotation.x = Math.PI * 0.5;
    ledCollar.position.set(0.165 * S, ledY, L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(ledCollar);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.165 * S, ledY, L.bodyD * 0.5 + 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('bodypack_rf_beacon_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLed * 0.92, 0))), matGlow, false));

    // ---- 4. Top Deck (+Y): SMA Antenna(s), LEMO Mic Jack & Mute Toggle Switch ----
    const smaConnectorGeo = makeLatheProfile([
        [0, 0], [L.rSma * 1.25, 0], [L.rSma * 1.25, 0.022 * S], [L.rSma * 0.92, 0.026 * S],
        [L.rSma * 0.92, 0.056 * S], [L.rSma * 1.08, 0.060 * S], [L.rSma * 1.08, 0.082 * S], [0, 0.082 * S]
    ], 16);

    const buildAntennaAt = (tag, xPos) => {
        const smaBase = markNamedPart(makeMesh(`bodypack_sma_jack_${tag}`, smaConnectorGeo, matBrass));
        smaBase.position.set(xPos, L.bodyTopY + 0.002 * S, 0);
        animGroup.add(smaBase);

        if (antennaStyle === 'stubby_uhf') {
            const stubbyGeo = makeLatheProfile([
                [0, 0], [L.rSma * 1.05, 0], [L.rSma * 1.05, 0.04 * S], [L.rSma * 0.88, 0.05 * S],
                [L.rSma * 0.96, 0.09 * S], [L.rSma * 0.84, 0.14 * S], [L.rSma * 0.72, L.antennaLen - 0.025 * S],
                [L.rSma * 0.45, L.antennaLen], [0, L.antennaLen]
            ], 16);
            const stubby = markNamedPart(makeMesh(`bodypack_antenna_stubby_${tag}`, stubbyGeo, matGrip));
            stubby.position.set(xPos, L.bodyTopY + 0.072 * S, 0);
            animGroup.add(stubby);
        } else {
            const bootGeo = makeLatheProfile([
                [0, 0], [L.rSma * 0.95, 0], [L.rSma * 0.85, 0.045 * S], [L.rSma * 0.52, 0.085 * S], [0, 0.085 * S]
            ], 14);
            const boot = makeMesh(`bodypack_antenna_boot_${tag}`, bootGeo, matGrip);
            boot.position.set(xPos, L.bodyTopY + 0.072 * S, 0);
            animGroup.add(boot);

            const flexSign = xPos >= 0 ? 1 : -1;
            const whipPts = [
                [xPos, L.bodyTopY + 0.145 * S, 0],
                [xPos + flexSign * 0.006 * S, L.bodyTopY + 0.145 * S + L.antennaLen * 0.38, -0.004 * S],
                [xPos + flexSign * 0.016 * S, L.bodyTopY + 0.145 * S + L.antennaLen * 0.75, -0.012 * S],
                [xPos + flexSign * 0.024 * S, L.bodyTopY + 0.145 * S + L.antennaLen, -0.018 * S]
            ];
            const whip = markNamedPart(makeMesh(`bodypack_antenna_whip_${tag}`, makeTaperedTube(whipPts, [0.014 * S, 0.011 * S, 0.008 * S, 0.007 * S], 14, 10), matGrip));
            animGroup.add(whip);

            const tipCap = makeMesh(`bodypack_antenna_tip_${tag}`, new THREE.SphereGeometry(0.011 * S, 10, 8), matBrass);
            tipCap.position.set(whipPts[3][0], whipPts[3][1], whipPts[3][2]);
            animGroup.add(tipCap);
        }
    };

    if (antennaStyle === 'dual_diversity') {
        buildAntennaAt('l', 0.175 * S);
        buildAntennaAt('r', -0.175 * S);
    } else {
        buildAntennaAt('main', 0.165 * S);
    }
    smaConnectorGeo.dispose();

    // LEMO / TA4F 4-Pin Lavalier Microphone Input Jack
    const micJackX = antennaStyle === 'dual_diversity' ? 0 : -0.155 * S;
    const micJackGeo = makeLatheProfile([
        [0, 0], [L.rJack * 1.22, 0], [L.rJack * 1.22, 0.020 * S], [L.rJack, 0.024 * S],
        [L.rJack, 0.068 * S], [L.rJack * 0.78, 0.072 * S], [L.rJack * 0.68, 0.050 * S], [0, 0.050 * S]
    ], 18);
    const micJack = markNamedPart(makeMesh('bodypack_lav_mic_jack', micJackGeo, matMetal));
    micJack.position.set(micJackX, L.bodyTopY + 0.002 * S, 0);
    animGroup.add(micJack);

    const pinGeo = new THREE.CylinderGeometry(L.rPin * 0.36, L.rPin * 0.36, 0.022 * S, 6);
    for (let p = 0; p < 4; p++) {
        const ang = (p / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pin = makeMesh(`bodypack_mic_pin_${p + 1}`, pinGeo, matBrass, false);
        pin.position.set(micJackX + Math.cos(ang) * (L.rJack * 0.34), L.bodyTopY + 0.058 * S, Math.sin(ang) * (L.rJack * 0.34));
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // Tactile Mute Slide Switch (Prismatic Pivot) + Protective Guard Rails
    const switchX = antennaStyle === 'dual_diversity' ? 0 : 0.0;
    const switchZ = antennaStyle === 'dual_diversity' ? 0.062 * S : 0.0;
    const guardGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.3);
    for (const sz of [-1, 1]) {
        const guard = makeMesh(`bodypack_mute_guard_${sz > 0 ? 'f' : 'b'}`, guardGeo, matChassis);
        guard.position.set(switchX, L.bodyTopY + 0.018 * S, switchZ + sz * 0.032 * S);
        animGroup.add(guard);
    }
    guardGeo.dispose();

    const mutePivot = markNamedPart(mountPivotAtLocal('mute_switch_pivot', animGroup, [switchX, L.bodyTopY + 0.022 * S, switchZ], {
        role: 'mute_toggle', kind: 'prismatic_slide', axes: ['x'], limitsMeters: { x: [-0.020 * S, 0.020 * S] }, defaultOpenRatio: 0
    }));
    const muteToggle = makeMesh('bodypack_mute_toggle', makeRoundedBox(0.044 * S, 0.034 * S, 0.036 * S, 0.008 * S, 2, 2.4), matDarkTrim);
    const muteCap = makeMesh('bodypack_mute_red_pip', makeRoundedBox(0.026 * S, 0.010 * S, 0.024 * S, 0.003 * S, 2, 2.3), matMutePip);
    muteCap.position.set(0, 0.016 * S, 0);
    mutePivot.add(muteToggle, muteCap);

    // Top-deck secondary RF status pip for top-down stage visibility
    const topLedDome = makeMesh('bodypack_top_status_led', new THREE.SphereGeometry(L.rLed * 0.85, 10, 8), matGlow, false);
    topLedDome.position.set(antennaStyle === 'dual_diversity' ? 0 : -0.055 * S, L.bodyTopY + 0.014 * S, antennaStyle === 'dual_diversity' ? -0.062 * S : 0.048 * S);
    animGroup.add(topLedDome);

    // ---- 5. Rear Face (-Z): Battery Door, FCC Spec Label & Spring-Steel Belt Clip ----
    const batteryDoor = markNamedPart(makeMesh('bodypack_battery_door', makeRecessedPanel(L.bodyW * 0.82, L.bodyH * 0.44, 0.028 * S, 0.022 * S, 0.012 * S, 0.005 * S), matDarkTrim));
    batteryDoor.rotation.y = Math.PI;
    batteryDoor.position.set(0, L.bodyCenterY - 0.17 * S, -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(batteryDoor);

    const rearLabelPlate = makeMesh('bodypack_rear_label_plate', makeRoundedBox(L.bodyW * 0.72, L.bodyH * 0.30, 0.012 * S, 0.004 * S, 2, 2.4), matDarkTrim);
    rearLabelPlate.position.set(0, L.bodyCenterY - 0.17 * S, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(rearLabelPlate);

    mountSurfaceDecal('bodypack_rear_fcc_label', rearLabelPlate, matRearLabel, [L.bodyW * 0.66, L.bodyH * 0.25], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Corner rear Torx chassis screws
    const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.012 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`bodypack_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal, false);
            screw.rotation.x = Math.PI * 0.5;
            screw.position.set(sx * (L.bodyW * 0.41), L.bodyCenterY + sy * (L.bodyH * 0.42), -L.bodyD * 0.5 - 0.002 * S);
            animGroup.add(screw);
        }
    }
    screwGeo.dispose();

    // Sculpted Spring-Steel Belt Clip mounted on upper rear (clear of lower FCC label)
    const clipMountY = L.bodyCenterY + 0.16 * S;
    const clipLugGeo = makeRoundedBox(0.036 * S, 0.072 * S, 0.044 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`bodypack_clip_lug_${sx > 0 ? 'l' : 'r'}`, clipLugGeo, matDarkTrim);
        lug.position.set(sx * 0.105 * S, clipMountY, -L.bodyD * 0.5 - 0.012 * S);
        animGroup.add(lug);
    }
    clipLugGeo.dispose();

    const clipPin = makeMesh('bodypack_clip_hinge_pin', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.24 * S, 10), matMetal);
    clipPin.rotation.z = Math.PI * 0.5;
    clipPin.position.set(0, clipMountY, -L.bodyD * 0.5 - 0.022 * S);
    animGroup.add(clipPin);

    const clipPts = [
        [0, clipMountY + 0.085 * S, -L.bodyD * 0.5 - 0.056 * S],
        [0, clipMountY + 0.025 * S, -L.bodyD * 0.5 - 0.044 * S],
        [0, clipMountY - 0.055 * S, -L.bodyD * 0.5 - 0.054 * S],
        [0, clipMountY - 0.165 * S, -L.bodyD * 0.5 - 0.042 * S],
        [0, clipMountY - 0.215 * S, -L.bodyD * 0.5 - 0.068 * S]
    ];
    const beltClipArm = markNamedPart(makeMesh('bodypack_belt_clip', makeTaperedTube(clipPts, [0.058 * S, 0.068 * S, 0.064 * S, 0.052 * S, 0.044 * S], 18, 10, {
        profile: 'strap', aspect: 0.16, widthHint: [1, 0, 0]
    }), matMetal));
    animGroup.add(beltClipArm);

    // ---- 6. Sockets & Analytical Colliders ----
    const topLabelY = L.bodyTopY + 0.15 * S + L.antennaLen + 0.10 * S;
    addSocket('label_anchor', animGroup, [0, topLabelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    if (dockPlinth) {
        addAutoCollider(dockPlinth, { name: 'col_dock_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }
    addAutoCollider(chassisMesh, { name: 'col_bodypack_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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