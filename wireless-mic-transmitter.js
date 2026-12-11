// Asset: wireless_mic_transmitter | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Pro-Audio Wireless Mic Transmitter with OLED Telemetry, Belt Clip & Optional Magnetic Charging Dock
export const meta = {
    id: 'wireless_mic_transmitter',
    name: 'Wireless Mic Transmitter',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'audio_hardware', 'wireless_transmitter'],
    sceneTags: ['audio', 'microphone', 'transmitter', 'wireless', 'broadcast', 'product', 'studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_obsidian', options: ['studio_obsidian', 'broadcast_silver', 'creator_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.18, max: 0.28, step: 0.02 },
        antennaStyle: { type: 'select', group: 'structure', default: 'whip', options: ['whip', 'stubby', 'dual_diversity'] },
        hasDock: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Obsidian TX', values: { colorway: 'studio_obsidian', accentColor: '', bodyDepth: 0.22, antennaStyle: 'whip', hasDock: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Stubby TX', values: { colorway: 'broadcast_silver', accentColor: '', bodyDepth: 0.18, antennaStyle: 'stubby', hasDock: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dual-Diversity Pro Dock', values: { colorway: 'creator_cobalt', accentColor: '', bodyDepth: 0.28, antennaStyle: 'dual_diversity', hasDock: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Broadcast Live', values: { colorway: 'studio_obsidian', accentColor: '#00E5FF', bodyDepth: 0.24, antennaStyle: 'dual_diversity', hasDock: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Silver Field Bodypack', values: { colorway: 'broadcast_silver', accentColor: '#FF9E2C', bodyDepth: 0.20, antennaStyle: 'dual_diversity', hasDock: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wireless_mic_receiver', 'lavalier_clip_mic', 'studio_audio_interface', 'boom_condenser_mic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_obsidian', 'broadcast_silver', 'creator_cobalt'], 'studio_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyDepth = clamp(options.bodyDepth, 0.18, 0.28, 0.22);
    const antennaStyle = pick(options.antennaStyle, ['whip', 'stubby', 'dual_diversity'], 'whip');
    const hasDock = options.hasDock !== undefined ? Boolean(options.hasDock) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyDepth, antennaStyle, hasDock, nightMode, scale: S });

    const PALETTES = {
        studio_obsidian: { body: '#2E3440', rubber: '#1F232B', metal: '#B8C4D0', darkMetal: '#3A414A', accent: '#E04F5F', glow: '#00E5FF' },
        broadcast_silver: { body: '#CFD8E3', rubber: '#272C35', metal: '#DCE4EC', darkMetal: '#48505C', accent: '#FF9E2C', glow: '#3FB950' },
        creator_cobalt: { body: '#2B5EA8', rubber: '#1E2530', metal: '#C6D2DF', darkMetal: '#343D4B', accent: '#FF6B4A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const bodyW = 0.56 * S;
    const bodyH = 0.72 * S;
    const bodyD = bodyDepth * S;
    const cradleW = bodyW + 0.10 * S;
    const cradleD = bodyD + 0.10 * S;
    const dockW = Math.max(0.78 * S, cradleW + 0.12 * S);
    const dockH = 0.15 * S;
    const dockD = Math.max(0.50 * S, cradleD + 0.12 * S);
    const footH = 0.024 * S;
    const bodyBaseY = hasDock ? (dockH + 0.004 * S) : footH;
    const bodyCenterY = bodyBaseY + bodyH * 0.5;
    const bodyTopY = bodyBaseY + bodyH;
    const antH = antennaStyle === 'stubby' ? 0.22 * S : 0.44 * S;

    const L = strictLayout({
        S, bodyW, bodyH, bodyD, cradleW, cradleD, dockW, dockH, dockD, footH,
        bodyBaseY, bodyCenterY, bodyTopY,
        frontZ: bodyD * 0.5,
        backZ: -bodyD * 0.5,
        screenW: bodyW * 0.72,
        screenH: bodyH * 0.36,
        screenY: bodyCenterY + bodyH * 0.18,
        ctrlY: bodyCenterY - bodyH * 0.20,
        antX: bodyW * 0.28,
        jackX: -bodyW * 0.24,
        antH,
        antTipY: bodyTopY + antH + 0.04 * S,
        topAnchorY: bodyTopY + antH + 0.12 * S,
        smooth: roleProfile.smoothness
    });

    const matBody = makeMat('mat_tx_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.22, hdrClearcoat: 0.45, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_tx_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_tx_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkMetal = makeMat('mat_tx_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matAccent = makeMat('mat_tx_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.42, metalness: 0.12
    });
    const matGold = makeMat('mat_tx_gold', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_tx_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matOled = makeCanvasDecal('mat_tx_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A1018';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);

        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(24, 24, 118, 36);
        ctx2d.fillStyle = '#0A1018';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('TX CH-04', 32, 50, 102);

        ctx2d.fillStyle = '#8FA4BC';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('UHF 24-BIT', 162, 50, 170);

        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(388 + i * 24, 56 - (i + 1) * 8, 16, (i + 1) * 8);
        }

        ctx2d.fillStyle = '#F2F7FC';
        ctx2d.font = 'bold 64px monospace';
        ctx2d.fillText('584.250', 26, 148, 340);
        ctx2d.fillStyle = '#8FA4BC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('MHz', 384, 148, 96);

        ctx2d.fillStyle = '#1D2938';
        ctx2d.fillRect(26, 178, w - 52, 34);
        const segColors = ['#3FB950', '#3FB950', '#3FB950', '#3FB950', '#3FB950', '#3FB950', '#FF9E2C', '#FF9E2C', '#E04F5F'];
        for (let i = 0; i < segColors.length; i++) {
            ctx2d.fillStyle = segColors[i];
            ctx2d.fillRect(34 + i * 48, 184, 38, 22);
        }

        ctx2d.fillStyle = '#CFE0F5';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('GAIN +12dB   RF 30mW', 26, 266, 300);

        ctx2d.strokeStyle = '#CFE0F5';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(396, 240, 72, 32);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(402, 246, 56, 20);
        ctx2d.fillStyle = '#CFE0F5';
        ctx2d.fillRect(468, 248, 10, 16);
    }, {
        width: 512, height: 300, transparent: false, roughness: 0.14, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matRearBadge = makeCanvasDecal('mat_tx_rear_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#7C8B9E';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6EEF8';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('TX-PRO DIGITAL', 28, 66, w - 56);
        ctx2d.fillStyle = '#9BAAC0';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('470-608 MHz · 5V USB-C', 28, 118, w - 56);
    }, { width: 512, height: 160, transparent: false, roughness: 0.38, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tx_body) matByName.mat_tx_body.color.set(p.body);
        if (matByName.mat_tx_rubber) matByName.mat_tx_rubber.color.set(p.rubber);
        if (matByName.mat_tx_metal) matByName.mat_tx_metal.color.set(p.metal);
        if (matByName.mat_tx_dark_metal) matByName.mat_tx_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_tx_accent) matByName.mat_tx_accent.color.set(p.accent);
        if (matByName.mat_tx_glow) {
            matByName.mat_tx_glow.color.set(g);
            setDayEmissive(matByName.mat_tx_glow, g, 0.35);
            setNightEmissive(matByName.mat_tx_glow, g, 1.55);
        }
        if (matByName.mat_tx_oled_decal) {
            setDayEmissive(matByName.mat_tx_oled_decal, g, 0.35);
            setNightEmissive(matByName.mat_tx_oled_decal, g, 1.25);
        }
        if (matByName.mat_tx_dock_plaque) {
            setDayEmissive(matByName.mat_tx_dock_plaque, g, 0.28);
            setNightEmissive(matByName.mat_tx_dock_plaque, g, 1.20);
        }
    });

    // Primary Chassis & Tactile Side Grips
    const chassis = markNamedPart(makeMesh('tx_chassis', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.055 * S, 3, 2.6), matBody));
    chassis.position.set(0, L.bodyCenterY, 0);
    animGroup.add(chassis);

    const gripGeo = makeRoundedBox(0.044 * S, L.bodyH * 0.72, L.bodyD * 0.76, 0.016 * S, 2, 2.5);
    for (const [idx, sx] of [-1, 1].entries()) {
        const grip = markNamedPart(makeMesh(`tx_side_grip_${idx === 0 ? 'r' : 'l'}`, gripGeo, matRubber));
        grip.position.set(sx * (L.bodyW * 0.5 - 0.006 * S), L.bodyCenterY - 0.02 * S, 0);
        animGroup.add(grip);
    }
    gripGeo.dispose();

    // Front OLED Telemetry Bay
    const screenBezel = markNamedPart(makeMesh(
        'tx_screen_bezel',
        makeRecessedPanel(L.screenW, L.screenH, 0.040 * S, 0.026 * S, 0.018 * S, 0.006 * S),
        matDarkMetal
    ));
    screenBezel.position.set(0, L.screenY, L.frontZ + 0.010 * S);
    animGroup.add(screenBezel);

    const screenBacking = markNamedPart(makeMesh(
        'tx_screen_backing',
        makeRoundedBox(L.screenW - 0.060 * S, L.screenH - 0.060 * S, 0.012 * S, 0.004 * S, 2, 2.6),
        matRubber
    ));
    screenBacking.position.set(0, L.screenY, L.frontZ + 0.018 * S);
    animGroup.add(screenBacking);
    mountSurfaceDecal('tx_oled_face', screenBacking, matOled, [L.screenW - 0.072 * S, L.screenH - 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Lower Front Control Deck & Tactile Buttons
    const ctrlPlate = markNamedPart(makeMesh(
        'tx_ctrl_plate',
        makeRoundedBox(L.bodyW * 0.72, L.bodyH * 0.28, 0.026 * S, 0.010 * S, 2, 2.5),
        matDarkMetal
    ));
    ctrlPlate.position.set(0, L.ctrlY, L.frontZ + 0.006 * S);
    animGroup.add(ctrlPlate);

    const btnZ = L.frontZ + 0.024 * S;
    const btnPower = markNamedPart(makeMesh('tx_btn_power', makeRoundedBox(0.066 * S, 0.066 * S, 0.022 * S, 0.014 * S, 2, 2.5), matAccent));
    btnPower.position.set(-L.bodyW * 0.20, L.ctrlY + 0.022 * S, btnZ);
    const btnNav = markNamedPart(makeMesh('tx_btn_nav', makeRoundedBox(0.095 * S, 0.066 * S, 0.022 * S, 0.014 * S, 2, 2.5), matMetal));
    btnNav.position.set(0, L.ctrlY + 0.022 * S, btnZ);
    const btnUp = makeMesh('tx_btn_gain_up', makeRoundedBox(0.056 * S, 0.036 * S, 0.020 * S, 0.008 * S, 2, 2.4), matMetal);
    btnUp.position.set(L.bodyW * 0.20, L.ctrlY + 0.044 * S, btnZ);
    const btnDn = makeMesh('tx_btn_gain_dn', makeRoundedBox(0.056 * S, 0.036 * S, 0.020 * S, 0.008 * S, 2, 2.4), matMetal);
    btnDn.position.set(L.bodyW * 0.20, L.ctrlY - 0.004 * S, btnZ);
    const statusLed = markNamedPart(makeMesh('tx_status_led', makeRoundedBox(0.11 * S, 0.022 * S, 0.014 * S, 0.007 * S, 2, 2.5), matGlow, false));
    statusLed.position.set(0, L.ctrlY - 0.056 * S, L.frontZ + 0.018 * S);
    animGroup.add(btnPower, btnNav, btnUp, btnDn, statusLed);

    // Top Deck Hardware: Antenna(s), Locking 3.5mm TRS Jack, Capsule Grille & Mute Switch
    const buildAntennaAssembly = (tag, ax, heightVal, tiltZ) => {
        const antGroup = new THREE.Group();
        antGroup.name = `tx_antenna_${tag}_grp`;
        antGroup.position.set(ax, L.bodyTopY - 0.014 * S, 0);
        antGroup.rotation.z = tiltZ;

        const baseGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.052 * S, 0.032 * S], [0.040 * S, 0.048 * S],
            [0.036 * S, 0.072 * S], [0, 0.072 * S]
        ], 14);
        const baseMesh = markNamedPart(makeMesh(`tx_antenna_base_${tag}`, baseGeo, matMetal));
        antGroup.add(baseMesh);

        const bandGeo = makeLatheProfile([
            [0, 0.058 * S], [0.043 * S, 0.058 * S], [0.043 * S, 0.082 * S], [0, 0.082 * S]
        ], 14);
        antGroup.add(makeMesh(`tx_antenna_band_${tag}`, bandGeo, matAccent));

        const rMastBot = antennaStyle === 'stubby' ? 0.032 * S : 0.022 * S;
        const rMastTop = antennaStyle === 'stubby' ? 0.026 * S : 0.013 * S;
        const mastGeo = makeLatheProfile([
            [0, 0.070 * S], [rMastBot, 0.070 * S], [rMastBot * 0.92, heightVal * 0.45],
            [rMastTop, heightVal], [rMastTop * 1.15, heightVal + 0.022 * S], [0, heightVal + 0.032 * S]
        ], 12);
        const mastMesh = markNamedPart(makeMesh(`tx_antenna_mast_${tag}`, mastGeo, matRubber));
        antGroup.add(mastMesh);
        animGroup.add(antGroup);
    };

    buildAntennaAssembly('main', L.antX, L.antH, antennaStyle === 'dual_diversity' ? -0.10 : 0);
    if (antennaStyle === 'dual_diversity') {
        buildAntennaAssembly('div', -L.antX * 0.95, L.antH * 0.86, 0.14);
    }

    const jackXPos = antennaStyle === 'dual_diversity' ? 0 : L.jackX;
    const jackGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.046 * S, 0.028 * S], [0.034 * S, 0.038 * S],
        [0.034 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const jackCollar = markNamedPart(makeMesh('tx_mic_jack_collar', jackGeo, matMetal));
    jackCollar.position.set(jackXPos, L.bodyTopY - 0.014 * S, 0.012 * S);
    const jackBore = makeMesh('tx_mic_jack_bore', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.016 * S, 10), matRubber);
    jackBore.position.set(jackXPos, L.bodyTopY + 0.052 * S, 0.012 * S);
    animGroup.add(jackCollar, jackBore);

    const muteBezel = makeMesh('tx_mute_bezel', makeRoundedBox(0.11 * S, 0.026 * S, 0.062 * S, 0.008 * S, 2, 2.5), matDarkMetal);
    muteBezel.position.set(antennaStyle === 'dual_diversity' ? 0 : -0.02 * S, L.bodyTopY + 0.004 * S, -0.042 * S);
    const muteSlider = markNamedPart(makeMesh('tx_mute_slider', makeRoundedBox(0.052 * S, 0.030 * S, 0.044 * S, 0.008 * S, 2, 2.4), matAccent));
    muteSlider.position.set(muteBezel.position.x + 0.018 * S, L.bodyTopY + 0.016 * S, -0.042 * S);
    animGroup.add(muteBezel, muteSlider);

    const capRing = makeMesh('tx_capsule_ring', makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.024 * S], [0.034 * S, 0.036 * S], [0, 0.036 * S]
    ], 12), matDarkMetal);
    capRing.position.set(L.antX * 0.12, L.bodyTopY - 0.008 * S, 0.038 * S);
    animGroup.add(capRing);

    // Side USB-C Port (-X flank)
    const usbcRim = makeMesh('tx_usbc_rim', makeRoundedBox(0.020 * S, 0.072 * S, 0.036 * S, 0.008 * S, 2, 2.5), matMetal);
    usbcRim.position.set(-L.bodyW * 0.5 - 0.012 * S, L.bodyCenterY - 0.14 * S, 0);
    const usbcSlot = makeMesh('tx_usbc_slot', makeRoundedBox(0.014 * S, 0.048 * S, 0.018 * S, 0.004 * S, 2, 2.4), matRubber);
    usbcSlot.position.set(-L.bodyW * 0.5 - 0.020 * S, L.bodyCenterY - 0.14 * S, 0);
    animGroup.add(usbcRim, usbcSlot);

    // Back 3/4 Polish: Recessed Battery Bay, Spring-Steel Belt Clip, Louvers, Torx Screws & Compliance Badge
    const battRecess = markNamedPart(makeMesh(
        'tx_batt_recess',
        makeRecessedPanel(L.bodyW * 0.68, L.bodyH * 0.44, 0.032 * S, 0.024 * S, 0.014 * S, 0.005 * S),
        matDarkMetal
    ));
    battRecess.rotation.y = Math.PI;
    battRecess.position.set(0, L.bodyCenterY - L.bodyH * 0.14, L.backZ - 0.008 * S);
    animGroup.add(battRecess);

    const battLatch = makeMesh('tx_batt_latch', makeRoundedBox(0.12 * S, 0.034 * S, 0.018 * S, 0.006 * S, 2, 2.4), matMetal);
    battLatch.position.set(0, L.bodyCenterY - L.bodyH * 0.30, L.backZ - 0.018 * S);
    animGroup.add(battLatch);

    const rearSpecPlate = makeMesh('tx_rear_spec_plate', makeRoundedBox(L.bodyW * 0.50, 0.095 * S, 0.012 * S, 0.004 * S, 2, 2.6), matRubber);
    rearSpecPlate.position.set(0, L.bodyCenterY - L.bodyH * 0.16, L.backZ - 0.014 * S);
    animGroup.add(rearSpecPlate);
    mountSurfaceDecal('tx_rear_spec_face', rearSpecPlate, matRearBadge, [L.bodyW * 0.44, 0.076 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const clipSaddle = makeMesh('tx_belt_clip_saddle', makeRoundedBox(0.18 * S, 0.068 * S, 0.036 * S, 0.010 * S, 2, 2.5), matDarkMetal);
    clipSaddle.position.set(0, L.bodyCenterY + L.bodyH * 0.24, L.backZ - 0.014 * S);
    const clipPin = makeMesh('tx_belt_clip_pin', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.21 * S, 10), matMetal);
    clipPin.rotation.z = Math.PI * 0.5;
    clipPin.position.set(0, L.bodyCenterY + L.bodyH * 0.24, L.backZ - 0.026 * S);
    const clipPts = [
        [0, L.bodyCenterY + L.bodyH * 0.24, L.backZ - 0.020 * S],
        [0, L.bodyCenterY + L.bodyH * 0.27, L.backZ - 0.076 * S],
        [0, L.bodyCenterY + L.bodyH * 0.14, L.backZ - 0.092 * S],
        [0, L.bodyCenterY + L.bodyH * 0.02, L.backZ - 0.078 * S],
        [0, L.bodyCenterY - L.bodyH * 0.04, L.backZ - 0.105 * S]
    ];
    const clipArm = markNamedPart(makeMesh(
        'tx_belt_clip_arm',
        makeTaperedTube(clipPts, [0.056 * S, 0.062 * S, 0.058 * S, 0.050 * S, 0.046 * S], 18, 8, {
            profile: 'strap', aspect: 0.22, widthHint: [1, 0, 0]
        }),
        matMetal
    ));
    animGroup.add(clipSaddle, clipPin, clipArm);

    const screwGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.014 * S, 6);
    for (const [ix, sx] of [-1, 1].entries()) {
        for (const [iy, sy] of [-1, 1].entries()) {
            const screw = makeMesh(`tx_rear_screw_${ix}_${iy}`, screwGeo, matMetal);
            screw.rotation.x = Math.PI * 0.5;
            screw.position.set(sx * (L.bodyW * 0.39), L.bodyCenterY + sy * (L.bodyH * 0.39), L.backZ - 0.004 * S);
            animGroup.add(screw);
        }
    }
    screwGeo.dispose();

    const ventGeo = makeRoundedBox(L.bodyW * 0.44, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const vent = makeMesh(`tx_rear_vent_${i + 1}`, ventGeo, matRubber);
        vent.position.set(0, L.bodyCenterY + L.bodyH * (0.09 - i * 0.045), L.backZ - 0.004 * S);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // Bottom Pogo Charging Contacts
    const pogoGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.012 * S, 8);
    for (let i = -1; i <= 1; i++) {
        const pogo = makeMesh(`tx_pogo_contact_${i + 2}`, pogoGeo, matGold);
        pogo.position.set(i * 0.068 * S, L.bodyBaseY + 0.004 * S, 0);
        animGroup.add(pogo);
    }
    pogoGeo.dispose();

    // Optional Magnetic Charging Dock vs Standalone Rubber Base Feet
    let dockBase = null;
    if (hasDock) {
        dockBase = markNamedPart(makeMesh('tx_dock_base', makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.032 * S, 3, 2.6), matRubber));
        dockBase.position.set(0, L.dockH * 0.5, 0);
        animGroup.add(dockBase);

        const dockCradle = markNamedPart(makeMesh(
            'tx_dock_cradle',
            makeRecessedPanel(L.cradleW, 0.08 * S, L.cradleD, 0.042 * S, 0.056 * S, 0.008 * S, { upAxis: '+y' }),
            matDarkMetal
        ));
        dockCradle.position.set(0, L.dockH + 0.028 * S, 0);
        animGroup.add(dockCradle);

        const dockLed = makeMesh('tx_dock_charge_led', makeRoundedBox(L.dockW * 0.36, 0.016 * S, 0.014 * S, 0.005 * S, 2, 2.4), matGlow, false);
        dockLed.position.set(0, L.dockH - 0.024 * S, L.dockD * 0.5 + 0.002 * S);
        animGroup.add(dockLed);

        const plaqueHousing = markNamedPart(makeMesh('tx_dock_plaque_bezel', makeRoundedBox(0.30 * S, 0.084 * S, 0.038 * S, 0.010 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, dockBase, '+z', 0.010 * S, [0, -0.012 * S, 0], animGroup);
        const matDockPlaque = makeCanvasDecal('mat_tx_dock_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px monospace';
            ctx2d.fillText('TX-PRO DOCK', 36, 74, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('CHARGING · RF SYNC', 36, 122, w - 72);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
        });
        mountSurfaceDecal('tx_dock_plaque_face', plaqueHousing, matDockPlaque, [0.25 * S, 0.062 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const dockFootGeo = makeRoundedBox(0.10 * S, 0.024 * S, 0.10 * S, 0.008 * S, 2, L.smooth);
        for (const [ix, sx] of [-1, 1].entries()) {
            for (const [iz, sz] of [-1, 1].entries()) {
                const foot = makeMesh(`tx_dock_foot_${ix}_${iz}`, dockFootGeo, matMetal);
                foot.position.set(sx * (L.dockW * 0.40), 0.012 * S, sz * (L.dockD * 0.36));
                animGroup.add(foot);
            }
        }
        dockFootGeo.dispose();
    } else {
        const standFootGeo = makeRoundedBox(0.088 * S, L.footH, 0.064 * S, 0.008 * S, 2, L.smooth);
        for (const [ix, sx] of [-1, 1].entries()) {
            for (const [iz, sz] of [-1, 1].entries()) {
                const foot = makeMesh(`tx_base_foot_${ix}_${iz}`, standFootGeo, matRubber);
                foot.position.set(sx * (L.bodyW * 0.34), L.footH * 0.5, sz * (L.bodyD * 0.30));
                animGroup.add(foot);
            }
        }
        standFootGeo.dispose();
    }

    // Kinetic RF Telemetry Core & Orbit Ring (Web3D Showcase Idle Motion)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.antX, L.antTipY + 0.03 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    const rfOrb = makeMesh('tx_rf_core_orb', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGlow, false);
    rfOrb.userData.allowFloat = true;
    corePivot.add(rfOrb);

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [L.antX, L.antTipY + 0.03 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(0.115 * S, 0.010 * S, 8, 24);
    const ringMesh = makeMesh('tx_rf_orbit_ring', ringGeo, matGlow, false);
    ringMesh.rotation.set(0.55, 0, 0.25);
    ringMesh.userData.allowFloat = true;
    ringPivot.add(ringMesh);
    ringGeo.dispose();

    // Standard Showcase Socket + Role-Specific Mic Input Port Socket
    addSocket('label_anchor', animGroup, [0, L.topAnchorY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('mic_input_port', animGroup, [jackXPos, L.bodyTopY + 0.055 * S, 0.012 * S], [-Math.PI * 0.5, 0, 0], {
        accepts: ['pipe_port', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_tx_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (dockBase) {
        addAutoCollider(dockBase, { name: 'col_tx_dock', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}