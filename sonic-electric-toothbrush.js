// Asset: sonic_electric_toothbrush | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Web3D showcase sonic electric toothbrush with inductive dock, OLED console, contoured bristles, and optional travel cap.
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom

export const meta = {
    id: 'sonic_electric_toothbrush',
    name: 'Sonic Electric Toothbrush',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'sonic_oral_care'],
    sceneTags: ['ecommerce', 'product', 'toothbrush', 'sonic', 'personal_care', 'minimal', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pearl_white', options: ['pearl_white', 'midnight_obsidian', 'blush_rose', 'alpine_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleSlenderness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        hasTravelCap: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pearl Studio Docked', values: { colorway: 'pearl_white', accentColor: '', handleSlenderness: 1.0, hasChargingDock: true, hasTravelCap: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Alpine Slim Standalone', values: { colorway: 'alpine_mint', accentColor: '', handleSlenderness: 0.85, hasChargingDock: false, hasTravelCap: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Pro Complete', values: { colorway: 'midnight_obsidian', accentColor: '#D4A24C', handleSlenderness: 1.15, hasChargingDock: true, hasTravelCap: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Charge Telemetry', values: { colorway: 'midnight_obsidian', accentColor: '#00E5FF', handleSlenderness: 1.05, hasChargingDock: true, hasTravelCap: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Blush Travel Edition', values: { colorway: 'blush_rose', accentColor: '#FF8A80', handleSlenderness: 0.95, hasChargingDock: false, hasTravelCap: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cordless_water_flosser', 'uv_toothbrush_sanitizer', 'smart_bathroom_scale', 'ceramic_soap_dispenser'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pearl_white', 'midnight_obsidian', 'blush_rose', 'alpine_mint'], 'pearl_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleSlenderness = clamp(options.handleSlenderness, 0.85, 1.18, 1.0);
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const hasTravelCap = options.hasTravelCap !== undefined ? Boolean(options.hasTravelCap) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, handleSlenderness, hasChargingDock, hasTravelCap, nightMode, scale: S });

    const PALETTES = {
        pearl_white: { body: '#F2F5F8', metal: '#C4CDD6', rubber: '#323842', dock: '#E6EBF0', bristleAccent: '#2F88E8', glow: '#00E5FF' },
        midnight_obsidian: { body: '#232830', metal: '#B8C4D0', rubber: '#181C22', dock: '#1E232B', bristleAccent: '#38BDF8', glow: '#00E5FF' },
        blush_rose: { body: '#F4D8D4', metal: '#D4A27C', rubber: '#584448', dock: '#EAD0CC', bristleAccent: '#E06C75', glow: '#FF8A80' },
        alpine_mint: { body: '#D9EEE7', metal: '#B8C8C4', rubber: '#2E403B', dock: '#CCE2DA', bristleAccent: '#2E9E76', glow: '#34D399' }
    };
    const pal = PALETTES[colorway] || PALETTES.pearl_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        rDockBase: 0.22 * S,
        rDockBody: 0.235 * S,
        dockH: 0.135 * S,
        yHandleBot: hasChargingDock ? 0.088 * S : 0.0,
        handleH: 0.72 * S,
        rHandleBase: 0.088 * handleSlenderness * S,
        rHandleMid: 0.104 * handleSlenderness * S,
        rHandleTop: 0.076 * handleSlenderness * S,
        rShaft: 0.022 * S,
        neckLen: 0.255 * S,
        headW: 0.066 * S,
        headH: 0.205 * S,
        headD: 0.034 * S,
        smooth: roleProfile.smoothness
    });

    const yHandleTop = L.yHandleBot + L.handleH;
    const yHeadPivot = yHandleTop + 0.068 * S;

    const matBody = makeMat('mat_tb_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.74, hdrClearcoatRoughness: 0.14
    });
    const matDock = makeMat('mat_tb_dock', 'primary_surface', {
        color: pal.dock, roughness: 0.42, metalness: 0.05, hdrClearcoat: 0.48
    });
    const matMetal = makeMat('mat_tb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_tb_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matConsole = makeMat('mat_tb_console', 'secondary_trim', {
        color: '#161A22', roughness: 0.24, metalness: 0.14
    });
    const matBristleMain = makeMat('mat_tb_bristle_main', 'cloth_accent', {
        color: '#F7FAFC', roughness: 0.68, metalness: 0.02
    });
    const matBristleAccent = makeMat('mat_tb_bristle_accent', 'cloth_accent', {
        color: pal.bristleAccent, roughness: 0.62, metalness: 0.04
    });
    const matGlass = makeMat('mat_tb_glass', 'glass_clear', {
        color: '#E6F4FA', roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matOledDecal = makeCanvasDecal('mat_tb_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1018';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CLEAN', w * 0.5, h * 0.24, w - 36);
        ctx2d.strokeStyle = '#6EE7F9';
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        for (let i = 0; i <= 24; i++) {
            const px = 36 + (i / 24) * (w - 72);
            const py = h * 0.46 + Math.sin(i * 0.85) * 20;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = '600 28px sans-serif';
        ctx2d.fillText('42,000 VPM', w * 0.5, h * 0.67, w - 32);
        for (let b = 0; b < 3; b++) {
            ctx2d.fillStyle = b < 2 ? glowHex : '#2D3748';
            ctx2d.fillRect(46 + b * 62, h * 0.74, 48, 16);
        }
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('94% BAT', w * 0.5, h * 0.91, w - 32);
    }, {
        width: 256, height: 384, transparent: false, roughness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pearl_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tb_body) matByName.mat_tb_body.color.set(p.body);
        if (matByName.mat_tb_dock) matByName.mat_tb_dock.color.set(p.dock);
        if (matByName.mat_tb_metal) matByName.mat_tb_metal.color.set(p.metal);
        if (matByName.mat_tb_rubber) matByName.mat_tb_rubber.color.set(p.rubber);
        if (matByName.mat_tb_bristle_accent) matByName.mat_tb_bristle_accent.color.set(p.bristleAccent);
        if (matByName.mat_tb_glow) {
            matByName.mat_tb_glow.color.set(g);
            setDayEmissive(matByName.mat_tb_glow, g, 0.35);
            setNightEmissive(matByName.mat_tb_glow, g, 1.55);
        }
        if (matByName.mat_tb_oled_decal) {
            setDayEmissive(matByName.mat_tb_oled_decal, g, 0.42);
            setNightEmissive(matByName.mat_tb_oled_decal, g, 1.35);
        }
    });

    // ---- 1. Inductive Charging Dock (Structure Knob) ----
    if (hasChargingDock) {
        const dockSeg = lodSeg(30, 16);
        const dockPad = markNamedPart(makeMesh(
            'tb_dock_base_pad',
            makeLatheProfile([[0, 0], [L.rDockBase, 0], [L.rDockBase, 0.018 * S], [L.rDockBase * 0.96, 0.024 * S], [0, 0.024 * S]], dockSeg),
            matRubber
        ));
        animGroup.add(dockPad);

        const dockBody = markNamedPart(makeMesh(
            'tb_dock_body',
            makeLatheProfile([
                [0, 0.018 * S],
                [L.rDockBody * 0.94, 0.018 * S],
                [L.rDockBody, 0.042 * S],
                [L.rDockBody * 0.96, 0.095 * S],
                [L.rDockBody * 0.84, L.dockH],
                [L.rHandleBase * 1.18, L.dockH],
                [L.rHandleBase * 1.06, 0.094 * S],
                [0, 0.094 * S]
            ], dockSeg),
            matDock
        ));
        animGroup.add(dockBody);

        const dockTrimRing = makeMesh('tb_dock_cradle_ring', new THREE.TorusGeometry(L.rHandleBase * 1.15, 0.012 * S, 8, dockSeg), matMetal);
        dockTrimRing.rotation.x = Math.PI * 0.5;
        dockTrimRing.position.set(0, L.dockH - 0.004 * S, 0);
        animGroup.add(dockTrimRing);

        const dockGlowRing = makeMesh('tb_dock_charge_halo', new THREE.TorusGeometry(L.rDockBody * 0.985, 0.008 * S, 8, dockSeg), matGlow, false);
        dockGlowRing.rotation.x = Math.PI * 0.5;
        dockGlowRing.position.set(0, 0.044 * S, 0);
        animGroup.add(dockGlowRing);

        const dockPlaque = markNamedPart(makeMesh('tb_dock_front_bezel', makeRoundedBox(0.145 * S, 0.048 * S, 0.028 * S, 0.008 * S, 2, L.smooth), matMetal));
        mountOnBounds(dockPlaque, dockBody, '+z', 0.012 * S, [0, -0.008 * S, 0], animGroup);

        const matDockDecal = makeCanvasDecal('mat_tb_dock_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 40px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('SONIC PRO', w * 0.5, h * 0.52, w - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(w * 0.24, h * 0.68, w * 0.52, 12);
        }, { width: 320, height: 112, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true });
        mountSurfaceDecal('tb_dock_front_label', dockPlaque, matDockDecal, [0.122 * S, 0.034 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const dockUsbRecess = makeMesh('tb_dock_rear_usbc', makeRecessedPanel(0.088 * S, 0.046 * S, 0.028 * S, 0.012 * S, 0.016 * S, 0.004 * S), matRubber);
        dockUsbRecess.rotation.y = Math.PI;
        dockUsbRecess.position.set(0, 0.056 * S, -L.rDockBody + 0.008 * S);
        const dockCableBoot = makeMesh('tb_dock_cable_boot', makeRoundedBox(0.034 * S, 0.026 * S, 0.048 * S, 0.008 * S, 2, L.smooth), matRubber);
        dockCableBoot.position.set(0, 0.054 * S, -L.rDockBody - 0.014 * S);
        animGroup.add(dockUsbRecess, dockCableBoot);
    }

    // ---- 2. Sculpted Sonic Handle ----
    const handleSeg = lodSeg(28, 16);
    const bottomCap = markNamedPart(makeMesh(
        'tb_handle_bottom_cap',
        makeLatheProfile([
            [0, 0],
            [L.rHandleBase * 0.84, 0],
            [L.rHandleBase * 0.96, 0.014 * S],
            [L.rHandleBase * 0.97, 0.044 * S],
            [0, 0.044 * S]
        ], handleSeg),
        matMetal
    ));
    bottomCap.position.set(0, L.yHandleBot, 0);
    animGroup.add(bottomCap);

    const handleBody = markNamedPart(makeMesh(
        'tb_handle_body',
        makeLatheProfile([
            [0, 0.036 * S],
            [L.rHandleBase * 0.99, 0.036 * S],
            [L.rHandleBase * 1.04, 0.14 * S],
            [L.rHandleMid, 0.34 * S],
            [L.rHandleMid * 0.97, 0.54 * S],
            [L.rHandleTop * 1.06, 0.66 * S],
            [L.rHandleTop, L.handleH],
            [0, L.handleH]
        ], handleSeg),
        matBody
    ));
    handleBody.position.set(0, L.yHandleBot, 0);
    animGroup.add(handleBody);

    // ---- 3. Rear Anti-Slip Silicone Grip & Tactile Ribs (BACK 3/4 Polish) ----
    const rearGripZ = -L.rHandleMid + 0.012 * S;
    const gripSpine = markNamedPart(makeMesh(
        'tb_rear_grip_spine',
        makeRoundedBox(L.rHandleMid * 0.94, L.handleH * 0.62, 0.038 * S, 0.014 * S, 2, L.smooth),
        matRubber
    ));
    gripSpine.position.set(0, L.yHandleBot + L.handleH * 0.44, rearGripZ);
    animGroup.add(gripSpine);

    const ribGeo = makeRoundedBox(L.rHandleMid * 0.72, 0.012 * S, 0.014 * S, 0.004 * S, 2, L.smooth);
    for (let i = 0; i < 6; i++) {
        const rib = makeMesh(`tb_rear_grip_rib_${i + 1}`, ribGeo, matMetal);
        rib.position.set(0, L.yHandleBot + L.handleH * (0.24 + i * 0.075), rearGripZ - 0.016 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // ---- 4. Front Control Console, Tactile Buttons & OLED Telemetry Display ----
    const frontZ = L.rHandleMid - 0.014 * S;
    const consoleBezel = markNamedPart(makeMesh(
        'tb_front_console_bezel',
        makeRoundedBox(0.098 * S, 0.385 * S, 0.044 * S, 0.018 * S, 3, L.smooth),
        matConsole
    ));
    consoleBezel.position.set(0, L.yHandleBot + L.handleH * 0.52, frontZ);
    animGroup.add(consoleBezel);

    const pwrY = L.yHandleBot + L.handleH * 0.70;
    const pwrRing = makeMesh('tb_power_btn_ring', new THREE.TorusGeometry(0.032 * S, 0.006 * S, 8, lodSeg(20, 12)), matMetal);
    pwrRing.position.set(0, pwrY, frontZ + 0.022 * S);
    const pwrBtn = markNamedPart(makeMesh(
        'tb_power_button',
        makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.014 * S], [0.022 * S, 0.018 * S], [0, 0.016 * S]], lodSeg(20, 12)),
        matMetal
    ));
    pwrBtn.rotation.x = Math.PI * 0.5;
    pwrBtn.position.set(0, pwrY, frontZ + 0.014 * S);
    animGroup.add(pwrRing, pwrBtn);

    const modeBtn = makeMesh('tb_mode_toggle_btn', makeRoundedBox(0.044 * S, 0.020 * S, 0.018 * S, 0.007 * S, 2, L.smooth), matMetal);
    modeBtn.position.set(0, L.yHandleBot + L.handleH * 0.59, frontZ + 0.019 * S);
    animGroup.add(modeBtn);

    const oledHousing = markNamedPart(makeMesh(
        'tb_oled_bezel',
        makeRoundedBox(0.076 * S, 0.118 * S, 0.016 * S, 0.006 * S, 2, L.smooth),
        matConsole
    ));
    oledHousing.position.set(0, L.yHandleBot + L.handleH * 0.43, frontZ + 0.019 * S);
    animGroup.add(oledHousing);
    mountSurfaceDecal('tb_oled_screen', oledHousing, matOledDecal, [0.066 * S, 0.104 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const pipGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const px = (i - 1) * 0.022 * S;
        const pipMat = i === 1 ? matGlow : matMetal;
        const pip = makeMesh(`tb_mode_led_${i + 1}`, pipGeo, pipMat, false);
        pip.position.set(px, L.yHandleBot + L.handleH * 0.295, frontZ + 0.022 * S);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    // ---- 5. Pressure Sensor Collar (`core_pivot`) & Sonic Drive Shaft ----
    const neckCollar = markNamedPart(makeMesh(
        'tb_neck_metal_collar',
        makeLatheProfile([
            [0, 0],
            [L.rHandleTop * 0.98, 0],
            [L.rHandleTop * 0.94, 0.026 * S],
            [L.rHandleTop * 0.68, 0.044 * S],
            [0, 0.044 * S]
        ], handleSeg),
        matMetal
    ));
    neckCollar.position.set(0, yHandleTop - 0.008 * S, 0);
    animGroup.add(neckCollar);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, yHandleTop + 0.018 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 1.2 }
    }));
    const pressureRing = makeMesh('tb_pressure_sensor_ring', new THREE.TorusGeometry(L.rHandleTop * 0.955, 0.009 * S, 8, handleSeg), matGlow, false);
    pressureRing.rotation.x = Math.PI * 0.5;
    corePivot.add(pressureRing);

    const driveShaft = makeMesh(
        'tb_sonic_drive_shaft',
        makeLatheProfile([[0, 0], [L.rShaft * 1.15, 0], [L.rShaft, 0.072 * S], [L.rShaft * 0.85, 0.088 * S], [0, 0.088 * S]], lodSeg(16, 10)),
        matMetal
    );
    driveShaft.position.set(0, yHandleTop + 0.024 * S, 0);
    animGroup.add(driveShaft);

    // ---- 6. Replaceable Sonic Brush Head & Contoured Multi-Zone Bristles ----
    const brushHeadPivot = markNamedPart(mountPivotAtLocal('brush_head_pivot', animGroup, [0, yHeadPivot, 0], {
        role: 'sonic_head', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-8, 8] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', swayAmpDeg: 3.0, swayHz: 5.0 }
    }));

    const idRing = makeMesh('tb_head_id_ring', new THREE.TorusGeometry(0.042 * S, 0.009 * S, 8, lodSeg(20, 12)), matBristleAccent);
    idRing.rotation.x = Math.PI * 0.5;
    idRing.position.set(0, 0.008 * S, 0);
    brushHeadPivot.add(idRing);

    const neckPoints = [
        [0, -0.006 * S, 0],
        [0, 0.065 * S, -0.004 * S],
        [0, 0.165 * S, 0.004 * S],
        [0, L.neckLen, 0.002 * S]
    ];
    const neckRadii = [0.044 * S, 0.036 * S, 0.026 * S, 0.024 * S];
    const brushNeck = markNamedPart(makeMesh(
        'tb_brush_neck',
        makeTaperedTube(neckPoints, neckRadii, lodSeg(18, 10), lodSeg(14, 8), { profile: 'round', aspect: 0.88, normalHint: [0, 0, 1] }),
        matBody
    ));
    brushHeadPivot.add(brushNeck);

    const headCenterY = L.neckLen + L.headH * 0.45;
    const headPlate = markNamedPart(makeMesh(
        'tb_brush_head_plate',
        makeRoundedBox(L.headW, L.headH, L.headD, 0.015 * S, 3, 2.55, 0.86),
        matBody
    ));
    headPlate.position.set(0, headCenterY, 0.002 * S);
    brushHeadPivot.add(headPlate);

    // Rear silicone tongue-cleaner micro-ridges on brush head (-Z)
    const tongueRibGeo = makeRoundedBox(L.headW * 0.62, 0.009 * S, 0.010 * S, 0.003 * S, 2, L.smooth);
    for (let i = 0; i < 4; i++) {
        const tRib = makeMesh(`tb_tongue_cleaner_rib_${i + 1}`, tongueRibGeo, matRubber);
        tRib.position.set(0, headCenterY - 0.048 * S + i * 0.032 * S, -L.headD * 0.48);
        brushHeadPivot.add(tRib);
    }
    tongueRibGeo.dispose();

    // Contoured W-wave 3-column x 4-row bristle tufts + power-tip tuft (+Z)
    const rowWave = [0.056, 0.048, 0.058, 0.052];
    for (let r = 0; r < 4; r++) {
        const ty = headCenterY - 0.068 * S + r * 0.042 * S;
        const bLen = rowWave[r] * S;
        for (let c = -1; c <= 1; c++) {
            const tx = c * 0.017 * S;
            const isCenterAccent = (c === 0 && (r === 1 || r === 2));
            const tuftGeo = makeRoundedBox(0.013 * S, 0.028 * S, bLen, 0.004 * S, 2, 2.4);
            const tuft = makeMesh(`tb_bristle_tuft_${r + 1}_${c + 2}`, tuftGeo, isCenterAccent ? matBristleAccent : matBristleMain);
            tuft.position.set(tx, ty, L.headD * 0.36 + bLen * 0.5);
            brushHeadPivot.add(tuft);
        }
    }
    const powerTipLen = 0.064 * S;
    const powerTip = markNamedPart(makeMesh(
        'tb_bristle_power_tip',
        makeRoundedBox(0.026 * S, 0.026 * S, powerTipLen, 0.007 * S, 2, 2.5),
        matBristleAccent
    ));
    powerTip.position.set(0, headCenterY + 0.082 * S, L.headD * 0.36 + powerTipLen * 0.5);
    brushHeadPivot.add(powerTip);

    // ---- 7. Optional Frosted Travel Hygiene Cap (Structure Knob) ----
    if (hasTravelCap) {
        const capH = 0.275 * S;
        const capY = headCenterY + 0.008 * S;
        const capShell = markNamedPart(makeMesh(
            'tb_travel_cap_shell',
            makeRoundedBox(0.112 * S, capH, 0.128 * S, 0.046 * S, 3, 2.6),
            matGlass,
            false
        ));
        capShell.position.set(0, capY, 0.028 * S);
        brushHeadPivot.add(capShell);

        const capRim = makeMesh('tb_travel_cap_rim', new THREE.TorusGeometry(0.052 * S, 0.007 * S, 8, lodSeg(22, 12)), matMetal);
        capRim.rotation.x = Math.PI * 0.5;
        capRim.position.set(0, capY - capH * 0.44, 0.028 * S);
        brushHeadPivot.add(capRim);

        const ventGeo = makeRoundedBox(0.008 * S, 0.072 * S, 0.008 * S, 0.003 * S, 2, L.smooth);
        for (let v = -1; v <= 1; v++) {
            const vent = makeMesh(`tb_travel_cap_vent_${v + 2}`, ventGeo, matMetal);
            vent.position.set(v * 0.018 * S, capY + 0.02 * S, -0.036 * S);
            brushHeadPivot.add(vent);
        }
        ventGeo.dispose();
    }

    // ---- 8. Showcase Socket & Analytical Colliders ----
    const topAnchorY = yHeadPivot + headCenterY + L.headH * 0.5 + (hasTravelCap ? 0.14 * S : 0.10 * S);
    addSocket('label_anchor', animGroup, [0, topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_toothbrush_main', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });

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