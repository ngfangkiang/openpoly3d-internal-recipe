// Asset: sonic_electric_toothbrush | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Commercial showcase sonic electric toothbrush with ergonomic tapered barrel, OLED control panel, rear grip ribs, swappable sonic/rotary brush head, and inductive charging dock.

export const meta = {
    id: 'sonic_electric_toothbrush',
    name: 'Sonic Electric Toothbrush Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'charging_dock'],
    sceneTags: ['toothbrush', 'electric', 'sonic', 'ecommerce', 'product', 'showcase', 'clinical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pearl_mint', options: ['pearl_mint', 'obsidian_gold', 'sakura_rose'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleRadius: { type: 'number', group: 'proportion', default: 0.115, min: 0.095, max: 0.138, step: 0.005 },
        headStyle: { type: 'select', group: 'structure', default: 'sonic_oval', options: ['sonic_oval', 'rotary_round'] },
        hasDock: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pearl Mint Sonic Dock', values: { colorway: 'pearl_mint', accentColor: '', handleRadius: 0.115, headStyle: 'sonic_oval', hasDock: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sakura Travel Standalone', values: { colorway: 'sakura_rose', accentColor: '', handleRadius: 0.098, headStyle: 'sonic_oval', hasDock: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Obsidian Gold Rotary Pro', values: { colorway: 'obsidian_gold', accentColor: '', handleRadius: 0.132, headStyle: 'rotary_round', hasDock: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Charge Telemetry', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', handleRadius: 0.118, headStyle: 'sonic_oval', hasDock: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mint Rotary Standalone', values: { colorway: 'pearl_mint', accentColor: '#3FB950', handleRadius: 0.110, headStyle: 'rotary_round', hasDock: false, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['smart_water_flosser', 'uv_toothbrush_sanitizer', 'cordless_electric_shaver', 'smart_bathroom_scale'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pearl_mint', 'obsidian_gold', 'sakura_rose'], 'pearl_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleRadius = clamp(options.handleRadius, 0.095, 0.138, 0.115);
    const headStyle = pick(options.headStyle, ['sonic_oval', 'rotary_round'], 'sonic_oval');
    const hasDock = options.hasDock !== undefined ? Boolean(options.hasDock) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, handleRadius, headStyle, hasDock, nightMode, scale: S });

    const PALETTES = {
        pearl_mint: { body: '#EDF4F2', grip: '#45545C', metal: '#C4D0D8', dark: '#1D242C', bristleTip: '#2DB5A3', glow: '#00E5FF' },
        obsidian_gold: { body: '#272C36', grip: '#1A1E26', metal: '#D4A24C', dark: '#14171E', bristleTip: '#D4A24C', glow: '#FF9E2C' },
        sakura_rose: { body: '#F6E4E8', grip: '#5C4A52', metal: '#D8B4B8', dark: '#282026', bristleTip: '#E56B8A', glow: '#FF5C8D' }
    };
    const pal = PALETTES[colorway] || PALETTES.pearl_mint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        rHandle: handleRadius * S,
        handleH: 0.74 * S,
        dockH: hasDock ? 0.155 * S : 0.026 * S,
        rDock: Math.max(0.24 * S, handleRadius * S * 2.08),
        handleBaseY: hasDock ? 0.125 * S : 0.018 * S,
        collarH: 0.048 * S,
        neckH: 0.30 * S,
        rNeckBase: handleRadius * S * 0.34,
        rNeckTop: handleRadius * S * 0.21,
        headH: headStyle === 'sonic_oval' ? 0.19 * S : 0.135 * S,
        headW: headStyle === 'sonic_oval' ? 0.095 * S : 0.132 * S,
        headD: 0.036 * S
    });

    const handleTopY = L.handleBaseY + L.handleH;
    const collarTopY = handleTopY + L.collarH;
    const neckTopY = collarTopY + L.neckH;
    const totalTopY = neckTopY + L.headH;

    const matBody = makeMat('mat_tb_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.58, clearcoatRoughness: 0.18
    });
    const matGrip = makeMat('mat_tb_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_tb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_tb_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.42, metalness: 0.12, microKind: 'panel_lines'
    });
    const matBristleMain = makeMat('mat_tb_bristle_main', 'cloth_accent', {
        color: '#F5F8FA', roughness: 0.58, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBristleTip = makeMat('mat_tb_bristle_tip', 'cloth_accent', {
        color: pal.bristleTip, roughness: 0.48, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_tb_glass', 'glass_clear', {
        color: '#C8EBF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_tb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pearl_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tb_body) matByName.mat_tb_body.color.set(p.body);
        if (matByName.mat_tb_grip) matByName.mat_tb_grip.color.set(p.grip);
        if (matByName.mat_tb_metal) matByName.mat_tb_metal.color.set(p.metal);
        if (matByName.mat_tb_dark) matByName.mat_tb_dark.color.set(p.dark);
        if (matByName.mat_tb_bristle_tip) matByName.mat_tb_bristle_tip.color.set(p.bristleTip);
        if (matByName.mat_tb_glow) {
            matByName.mat_tb_glow.color.set(g);
            setDayEmissive(matByName.mat_tb_glow, g, 0.32);
            setNightEmissive(matByName.mat_tb_glow, g, 1.45);
        }
    });

    const dockMeshes = [];
    if (hasDock) {
        const dockProfile = [
            [0, 0.012 * S],
            [L.rDock * 0.90, 0.012 * S],
            [L.rDock, 0.036 * S],
            [L.rDock * 0.98, L.dockH * 0.62],
            [L.rDock * 0.88, L.dockH * 0.94],
            [L.rDock * 0.78, L.dockH],
            [L.rHandle * 1.18, L.dockH],
            [L.rHandle * 1.12, L.dockH - 0.032 * S],
            [0, L.dockH - 0.032 * S]
        ];
        const dockBody = markNamedPart(makeMesh('charging_dock_body', makeLatheProfile(dockProfile, 28, [1.0, 1.0, 0.92]), matBody));
        animGroup.add(dockBody);
        dockMeshes.push(dockBody);

        const dockBeltGeo = new THREE.TorusGeometry(L.rDock * 0.985, 0.011 * S, 8, 28);
        const dockBelt = makeMesh('charging_dock_trim_ring', dockBeltGeo, matMetal);
        dockBelt.rotation.x = Math.PI * 0.5;
        dockBelt.scale.set(1.0, 0.92, 1.0);
        dockBelt.position.set(0, L.dockH * 0.42, 0);
        animGroup.add(dockBelt);
        dockBeltGeo.dispose();

        const dockLedGeo = new THREE.TorusGeometry(L.rHandle * 1.24, 0.008 * S, 8, 24);
        const dockLed = makeMesh('charging_dock_led_ring', dockLedGeo, matGlow, false);
        dockLed.rotation.x = Math.PI * 0.5;
        dockLed.scale.set(1.0, 0.94, 1.0);
        dockLed.position.set(0, L.dockH + 0.003 * S, 0);
        animGroup.add(dockLed);
        dockLedGeo.dispose();

        const footGeo = makeRoundedBox(0.068 * S, 0.024 * S, 0.068 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGrip);
                foot.position.set(sx * L.rDock * 0.56, 0.012 * S, sz * L.rDock * 0.50);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh('dock_spec_plaque_bezel', makeRoundedBox(0.24 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, 2.55), matDark));
        mountOnBounds(plaqueBezel, dockBody, '+z', 0.012 * S, [0, -0.006 * S, 0], animGroup);
        const matDockPlaque = makeCanvasDecal('mat_tb_dock_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F141C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('SONIC PRO · IPX7', w * 0.5, h * 0.48, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('42,000 VPM · INDUCTIVE', w * 0.5, h * 0.80, w - 48);
        }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
        mountSurfaceDecal('dock_spec_plaque_face', plaqueBezel, matDockPlaque, [0.205 * S, 0.052 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const usbBay = makeMesh('dock_rear_usbc_bay', makeRecessedPanel(0.11 * S, 0.052 * S, 0.034 * S, 0.014 * S, 0.018 * S, 0.005 * S), matDark);
        usbBay.rotation.y = Math.PI;
        usbBay.position.set(0, L.dockH * 0.44, -L.rDock * 0.92 + 0.010 * S);
        const usbTongue = makeMesh('dock_rear_usbc_port', makeRoundedBox(0.056 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.4), matMetal);
        usbTongue.position.set(0, L.dockH * 0.44, -L.rDock * 0.92 - 0.002 * S);
        const cableStub = makeMesh('dock_rear_cable_grommet', makeRoundedBox(0.044 * S, 0.032 * S, 0.052 * S, 0.010 * S, 2, 2.4), matGrip);
        cableStub.position.set(0, L.dockH * 0.24, -L.rDock * 0.94 - 0.012 * S);
        animGroup.add(usbBay, usbTongue, cableStub);

        const caddyArm = markNamedPart(makeMesh('dock_spare_caddy_wing', makeRoundedBox(0.16 * S, 0.056 * S, 0.14 * S, 0.018 * S, 2, 2.55), matBody));
        caddyArm.position.set(-L.rDock - 0.045 * S, 0.048 * S, -0.02 * S);
        const caddyPeg = makeMesh('dock_spare_head_peg', makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.022 * S, 0.085 * S], [0.014 * S, 0.105 * S], [0, 0.105 * S]
        ], 14), matMetal);
        caddyPeg.position.set(-L.rDock - 0.068 * S, 0.068 * S, -0.02 * S);
        const caddyRingGeo = new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 18);
        const caddyRing = makeMesh('dock_spare_id_ring', caddyRingGeo, matBristleTip);
        caddyRing.rotation.x = Math.PI * 0.5;
        caddyRing.position.set(-L.rDock - 0.068 * S, 0.095 * S, -0.02 * S);
        animGroup.add(caddyArm, caddyPeg, caddyRing);
        caddyRingGeo.dispose();
        dockMeshes.push(caddyArm);
    } else {
        const basePad = markNamedPart(makeMesh('handle_standalone_foot', makeLatheProfile([
            [0, 0], [L.rHandle * 0.94, 0], [L.rHandle * 0.98, 0.018 * S], [L.rHandle * 0.90, 0.026 * S], [0, 0.026 * S]
        ], 24, [1.0, 1.0, 0.94]), matGrip));
        const baseTrimGeo = new THREE.TorusGeometry(L.rHandle * 0.96, 0.008 * S, 8, 24);
        const baseTrim = makeMesh('handle_standalone_trim', baseTrimGeo, matMetal);
        baseTrim.rotation.x = Math.PI * 0.5;
        baseTrim.scale.set(1.0, 0.94, 1.0);
        baseTrim.position.set(0, 0.022 * S, 0);
        animGroup.add(basePad, baseTrim);
        baseTrimGeo.dispose();
    }

    const handleProfile = [
        [0, 0],
        [L.rHandle * 0.86, 0],
        [L.rHandle * 0.96, 0.035 * S],
        [L.rHandle * 1.02, L.handleH * 0.22],
        [L.rHandle * 0.98, L.handleH * 0.58],
        [L.rHandle * 0.88, L.handleH * 0.86],
        [L.rHandle * 0.72, L.handleH * 0.96],
        [L.rHandle * 0.64, L.handleH],
        [0, L.handleH]
    ];
    const handleBarrel = markNamedPart(makeMesh('toothbrush_handle_body', makeLatheProfile(handleProfile, 28, [1.0, 1.0, 0.94]), matBody));
    handleBarrel.position.set(0, L.handleBaseY, 0);
    animGroup.add(handleBarrel);

    const baseCap = makeMesh('toothbrush_base_metal_cap', makeLatheProfile([
        [0, 0], [L.rHandle * 0.90, 0], [L.rHandle * 0.97, 0.028 * S], [L.rHandle * 0.95, 0.042 * S], [0, 0.042 * S]
    ], 24, [1.0, 1.0, 0.94]), matMetal);
    baseCap.position.set(0, L.handleBaseY + 0.004 * S, 0);
    animGroup.add(baseCap);

    const panelZ = L.rHandle * 0.91;
    const controlBezel = markNamedPart(makeMesh('handle_control_escutcheon', makeRoundedBox(L.rHandle * 0.92, L.handleH * 0.62, 0.042 * S, 0.018 * S, 3, 2.55), matDark));
    controlBezel.position.set(0, L.handleBaseY + L.handleH * 0.52, panelZ - 0.008 * S);
    animGroup.add(controlBezel);

    const rBtn = L.rHandle * 0.30;
    const pwrY = L.handleBaseY + L.handleH * 0.71;
    const pwrBezel = makeMesh('power_button_bezel', makeLatheProfile([
        [0, 0], [rBtn * 1.18, 0], [rBtn * 1.18, 0.016 * S], [rBtn * 0.96, 0.022 * S], [0, 0.022 * S]
    ], 20), matMetal);
    pwrBezel.rotation.x = Math.PI * 0.5;
    pwrBezel.position.set(0, pwrY, panelZ + 0.004 * S);

    const pwrCap = markNamedPart(makeMesh('power_button_cap', makeLatheProfile([
        [0, 0], [rBtn * 0.94, 0], [rBtn * 0.90, 0.014 * S], [rBtn * 0.65, 0.018 * S], [0, 0.014 * S]
    ], 20), matBody));
    pwrCap.rotation.x = Math.PI * 0.5;
    pwrCap.position.set(0, pwrY, panelZ + 0.014 * S);

    const pwrDot = makeMesh('power_button_led_dot', new THREE.SphereGeometry(0.010 * S, 10, 8), matGlow, false);
    pwrDot.scale.set(1.0, 1.0, 0.45);
    pwrDot.position.set(0, pwrY, panelZ + 0.030 * S);

    const modeBtn = makeMesh('mode_selector_button', makeRoundedBox(L.rHandle * 0.46, 0.046 * S, 0.024 * S, 0.012 * S, 2, 2.5), matMetal);
    modeBtn.position.set(0, L.handleBaseY + L.handleH * 0.58, panelZ + 0.010 * S);
    animGroup.add(pwrBezel, pwrCap, pwrDot, modeBtn);

    const oledY = L.handleBaseY + L.handleH * 0.37;
    const oledW = L.rHandle * 0.68;
    const oledH = L.handleH * 0.25;
    const oledRecess = markNamedPart(makeMesh('handle_oled_housing', makeRecessedPanel(oledW, oledH, 0.026 * S, 0.010 * S, 0.012 * S, 0.004 * S), matDark));
    oledRecess.position.set(0, oledY, panelZ + 0.009 * S);
    animGroup.add(oledRecess);

    const matOled = makeCanvasDecal('mat_tb_oled_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#090D14';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CLEAN', w * 0.5, h * 0.25, w - 48);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.fillText('2:00', w * 0.5, h * 0.52, w - 48);
        for (let i = 0; i < 3; i++) {
            ctx2d.fillStyle = i < 2 ? glowHex : '#2D3948';
            ctx2d.beginPath();
            ctx2d.arc(w * (0.30 + i * 0.20), h * 0.68, 14, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#9BB0C4';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.24, h * 0.80, w * 0.52, h * 0.11);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w * 0.26, h * 0.818, w * 0.40, h * 0.074);
    }, {
        width: 256, height: 384, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('handle_oled_face', oledRecess, matOled, [oledW * 0.76, oledH * 0.80], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const oledGlass = makeMesh('handle_oled_glass', makeRoundedBox(oledW * 0.88, oledH * 0.90, 0.008 * S, 0.003 * S, 2, 2.4), matGlass, false);
    oledGlass.position.set(0, oledY, panelZ + 0.023 * S);
    animGroup.add(oledGlass);

    const rearGripPad = markNamedPart(makeMesh('handle_rear_grip_pad', makeRoundedBox(L.rHandle * 0.86, L.handleH * 0.64, 0.036 * S, 0.014 * S, 2, 2.5), matGrip));
    rearGripPad.position.set(0, L.handleBaseY + L.handleH * 0.46, -(L.rHandle * 0.88));
    animGroup.add(rearGripPad);

    const ribGeo = makeRoundedBox(L.rHandle * 0.68, 0.018 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    for (let i = 0; i < 6; i++) {
        const rib = makeMesh(`handle_rear_grip_rib_${i + 1}`, ribGeo, matDark);
        rib.position.set(0, L.handleBaseY + L.handleH * (0.24 + i * 0.085), -(L.rHandle * 0.96));
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const sideTrimGeo = makeRoundedBox(0.016 * S, L.handleH * 0.56, 0.028 * S, 0.006 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const sideTrim = makeMesh(`handle_side_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matMetal);
        sideTrim.position.set(sx * (L.rHandle * 0.98), L.handleBaseY + L.handleH * 0.48, 0);
        animGroup.add(sideTrim);
    }
    sideTrimGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, handleTopY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pressureLedGeo = new THREE.TorusGeometry(L.rHandle * 0.66, 0.011 * S, 10, 26);
    const pressureLed = makeMesh('pressure_sensor_led_ring', pressureLedGeo, matGlow, false);
    pressureLed.rotation.x = Math.PI * 0.5;
    pressureLed.scale.set(1.0, 0.94, 1.0);
    corePivot.add(pressureLed);
    pressureLedGeo.dispose();

    const topCollar = markNamedPart(makeMesh('handle_top_metal_collar', makeLatheProfile([
        [0, 0], [L.rHandle * 0.66, 0], [L.rHandle * 0.62, L.collarH * 0.62], [L.rNeckBase * 1.28, L.collarH], [0, L.collarH]
    ], 24, [1.0, 1.0, 0.94]), matMetal));
    topCollar.position.set(0, handleTopY + 0.010 * S, 0);
    animGroup.add(topCollar);

    const drivePin = makeMesh('stainless_drive_shaft', makeLatheProfile([
        [0, 0], [L.rNeckBase * 0.72, 0], [L.rNeckBase * 0.68, 0.048 * S], [0, 0.048 * S]
    ], 16), matMetal);
    drivePin.position.set(0, collarTopY - 0.010 * S, 0);
    animGroup.add(drivePin);

    const headPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, collarTopY + 0.012 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const neckPoints = [
        [0, -0.012 * S, 0],
        [0, L.neckH * 0.30, 0.004 * S],
        [0, L.neckH * 0.68, 0.012 * S],
        [0, L.neckH + 0.012 * S, 0.018 * S]
    ];
    const neckRadii = [L.rNeckBase * 1.12, L.rNeckBase * 0.92, L.rNeckTop * 1.08, L.rNeckTop];
    const brushNeck = markNamedPart(makeMesh('brush_head_neck', makeTaperedTube(neckPoints, neckRadii, 16, 16), matBody));
    headPivot.add(brushNeck);

    const idRingGeo = new THREE.TorusGeometry(L.rNeckBase * 1.12, 0.009 * S, 8, 22);
    const idRing = makeMesh('brush_head_id_ring', idRingGeo, matBristleTip);
    idRing.rotation.x = Math.PI * 0.5;
    idRing.position.set(0, 0.008 * S, 0);
    headPivot.add(idRing);
    idRingGeo.dispose();

    const headCenterY = L.neckH + L.headH * 0.52;
    const headCenterZ = 0.020 * S;

    if (headStyle === 'sonic_oval') {
        const headBack = markNamedPart(makeMesh('sonic_brush_head_backing', makeRoundedBox(L.headW, L.headH, L.headD, 0.016 * S, 3, 2.6), matBody));
        headBack.position.set(0, headCenterY, headCenterZ);
        headPivot.add(headBack);

        const tonguePad = makeMesh('sonic_rear_tongue_pad', makeRoundedBox(L.headW * 0.68, L.headH * 0.70, 0.012 * S, 0.005 * S, 2, 2.4), matGrip);
        tonguePad.position.set(0, headCenterY, headCenterZ - L.headD * 0.5 - 0.002 * S);
        headPivot.add(tonguePad);

        const tongueRibGeo = makeRoundedBox(L.headW * 0.54, 0.010 * S, 0.009 * S, 0.003 * S, 2, 2.2);
        for (let i = -1; i <= 1; i++) {
            const tr = makeMesh(`sonic_tongue_rib_${i + 2}`, tongueRibGeo, matDark);
            tr.position.set(0, headCenterY + i * 0.036 * S, headCenterZ - L.headD * 0.5 - 0.007 * S);
            headPivot.add(tr);
        }
        tongueRibGeo.dispose();

        const tuftW = 0.020 * S;
        const tuftH = 0.024 * S;
        const tuftRows = 5;
        for (let r = 0; r < tuftRows; r++) {
            const t = (r / (tuftRows - 1)) * 2 - 1;
            const yPos = headCenterY + t * (L.headH * 0.34);
            const rowCount = Math.abs(t) > 0.7 ? 2 : 3;
            const bristleLen = (Math.abs(t) > 0.7 ? 0.072 : 0.064) * S;
            const tuftGeo = makeRoundedBox(tuftW, tuftH, bristleLen, 0.006 * S, 2, 2.3);
            for (let c = 0; c < rowCount; c++) {
                const xOff = rowCount === 2 ? (c === 0 ? -0.016 * S : 0.016 * S) : (c - 1) * 0.024 * S;
                const isAccent = (r === 0 || r === tuftRows - 1 || (r === 2 && c === 1));
                const tuft = makeMesh(`sonic_bristle_r${r + 1}_c${c + 1}`, tuftGeo, isAccent ? matBristleTip : matBristleMain);
                tuft.position.set(xOff, yPos, headCenterZ + L.headD * 0.5 + bristleLen * 0.5 - 0.008 * S);
                headPivot.add(tuft);
            }
            tuftGeo.dispose();
        }
    } else {
        const rHead = L.headW * 0.5;
        const rotaryBack = markNamedPart(makeMesh('rotary_brush_head_backing', makeLatheProfile([
            [0, 0], [rHead * 0.88, 0], [rHead, 0.014 * S], [rHead * 0.96, L.headD], [0, L.headD]
        ], 22), matBody));
        rotaryBack.rotation.x = Math.PI * 0.5;
        rotaryBack.position.set(0, headCenterY, headCenterZ - L.headD * 0.5);
        headPivot.add(rotaryBack);

        const rearCap = makeMesh('rotary_rear_flush_cap', makeLatheProfile([
            [0, 0], [rHead * 0.52, 0], [rHead * 0.48, 0.010 * S], [0, 0.010 * S]
        ], 16), matGrip);
        rearCap.rotation.x = -Math.PI * 0.5;
        rearCap.position.set(0, headCenterY, headCenterZ - L.headD * 0.5 + 0.002 * S);
        headPivot.add(rearCap);

        const outerTuftGeo = makeRoundedBox(0.020 * S, 0.020 * S, 0.068 * S, 0.006 * S, 2, 2.3);
        const outerCount = 8;
        for (let i = 0; i < outerCount; i++) {
            const ang = (i / outerCount) * Math.PI * 2;
            const tuft = makeMesh(`rotary_bristle_outer_${i + 1}`, outerTuftGeo, i % 2 === 0 ? matBristleMain : matBristleTip);
            tuft.position.set(
                Math.cos(ang) * rHead * 0.66,
                headCenterY + Math.sin(ang) * rHead * 0.66,
                headCenterZ + L.headD * 0.5 + 0.026 * S
            );
            tuft.rotation.z = ang;
            headPivot.add(tuft);
        }
        outerTuftGeo.dispose();

        const centerCup = makeMesh('rotary_bristle_center_cup', makeLatheProfile([
            [0, 0], [rHead * 0.36, 0], [rHead * 0.32, 0.058 * S], [0, 0.058 * S]
        ], 16), matBristleTip);
        centerCup.rotation.x = Math.PI * 0.5;
        centerCup.position.set(0, headCenterY, headCenterZ + L.headD * 0.5 - 0.006 * S);
        headPivot.add(centerCup);
    }

    addSocket('label_anchor', animGroup, [0, totalTopY + 0.10 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([handleBarrel, topCollar, brushNeck], { name: 'col_toothbrush_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });
    if (dockMeshes.length > 0) {
        addAutoCollider(dockMeshes, { name: 'col_charging_dock', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}