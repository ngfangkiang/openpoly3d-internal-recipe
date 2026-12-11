// Asset: laptop | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Modern studio clamshell laptop with articulated lid_pivot, 512px OS UI screen decal, sculpted keyboard deck, rear exhaust louvers, and toggleable aluminum riser stand + USB-C hub dongle.

export const meta = {
    id: 'laptop',
    name: 'Modern Studio Laptop',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_device', 'openable_lid', 'screen_display'],
    sceneTags: ['laptop', 'computer', 'office', 'workstation', 'tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'space_aluminum', options: ['space_aluminum', 'midnight_obsidian', 'pastel_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        screenSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasStandAndDongle: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.80, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.30, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Silver Open', values: { colorway: 'space_aluminum', accentColor: '', screenSize: 1.0, hasStandAndDongle: true, openAmount: 0.80, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mint Ultrabook 13"', values: { colorway: 'pastel_mint', accentColor: '', screenSize: 0.85, hasStandAndDongle: false, openAmount: 0.70, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Pro 16"', values: { colorway: 'midnight_obsidian', accentColor: '#00E5FF', screenSize: 1.20, hasStandAndDongle: true, openAmount: 0.90, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Late Night Coding', values: { colorway: 'midnight_obsidian', accentColor: '#00E5FF', screenSize: 1.05, hasStandAndDongle: true, openAmount: 0.80, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Closed Clamshell', values: { colorway: 'space_aluminum', accentColor: '#FF9E2C', screenSize: 1.0, hasStandAndDongle: false, openAmount: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ergonomic_office_chair', 'usb_c_dock_hub', 'wireless_mechanical_mouse', 'studio_desk_monitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['space_aluminum', 'midnight_obsidian', 'pastel_mint'], 'space_aluminum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const screenSize = clamp(options.screenSize, 0.85, 1.20, 1.0);
    const hasStandAndDongle = options.hasStandAndDongle !== undefined ? Boolean(options.hasStandAndDongle) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.80);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.30, 1.0);

    setAppliedOptions({ colorway, accentColor, screenSize, hasStandAndDongle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        space_aluminum: { body: '#C6D0DA', trim: '#2A3038', keycap: '#252A32', rubber: '#333942', hw: '#DCE4EC', trackpad: '#B4BFC9', glow: '#00E5FF', screenBg: '#121A2B' },
        midnight_obsidian: { body: '#2E3440', trim: '#181C22', keycap: '#1B1F26', rubber: '#1F232B', hw: '#8C98A8', trackpad: '#252B36', glow: '#00E5FF', screenBg: '#0D1320' },
        pastel_mint: { body: '#A8D8C8', trim: '#39464A', keycap: '#EEF3F2', rubber: '#4E5B5E', hw: '#E2E9EC', trackpad: '#93C7B6', glow: '#FF9E2C', screenBg: '#16242C' }
    };
    const pal = PALETTES[colorway] || PALETTES.space_aluminum;
    const glowHex = resolveHex(accentColor, pal.glow);

    const kScale = S * screenSize;
    const standLift = hasStandAndDongle ? 0.036 * S : 0;
    const L = strictLayout({
        S,
        kScale,
        standLift,
        baseW: 0.345 * kScale,
        baseD: 0.242 * kScale,
        baseH: 0.017 * S,
        footH: 0.005 * S,
        rFoot: 0.013 * kScale,
        rCorner: 0.010 * S,
        lidW: 0.343 * kScale,
        lidD: 0.236 * kScale,
        lidThick: 0.010 * S,
        rLidCorner: 0.006 * S,
        rHinge: 0.007 * S,
        kbW: 0.278 * kScale,
        kbD: 0.112 * kScale,
        tpW: 0.122 * kScale,
        tpD: 0.078 * kScale,
        baseBotY: standLift + 0.005 * S,
        baseTopY: standLift + 0.005 * S + 0.017 * S,
        hingeY: standLift + 0.005 * S + 0.017 * S + 0.002 * S,
        hingeZ: -0.242 * kScale * 0.5 + 0.010 * S,
        maxOpenDeg: 135,
        openAngleRad: openAmount * (135 * Math.PI / 180)
    });

    const matBody = makeMat('mat_laptop_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', normalScale: 0.16, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_laptop_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.16,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.18
    });
    const matKeycap = makeMat('mat_laptop_keycap', 'secondary_trim', {
        color: pal.keycap, roughness: 0.74, metalness: 0.02
    });
    const matRubber = makeMat('mat_laptop_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber', normalScale: 0.25
    });
    const matHw = makeMat('mat_laptop_hw', 'metal_hardware', {
        color: pal.hw, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrackpad = makeMat('mat_laptop_trackpad', 'glass_clear', {
        color: pal.trackpad, roughness: 0.14, metalness: 0.14
    });
    const matScreenGlass = makeMat('mat_laptop_glass', 'glass_clear', {
        color: '#CFE8FF', roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.16, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_laptop_led', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_laptop_screen_ui', (ctx, w, h) => {
        const bgGrad = ctx.createLinearGradient(0, 0, w, h);
        bgGrad.addColorStop(0, '#0F172A');
        bgGrad.addColorStop(0.55, '#172554');
        bgGrad.addColorStop(1, '#1E1B4B');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        // Top OS menu bar
        ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
        ctx.fillRect(0, 0, w, 24);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('STUDIO OS  •  WORKSPACE', 14, 16, 220);
        ctx.fillStyle = glowHex;
        ctx.fillText('100%  •  09:41', w - 104, 16, 94);

        // Left code editor window
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.fillRect(22, 40, 224, 212);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.lineWidth = 2;
        ctx.strokeRect(22, 40, 224, 212);
        ctx.fillStyle = '#FF5F56'; ctx.beginPath(); ctx.arc(36, 54, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFBD2E'; ctx.beginPath(); ctx.arc(50, 54, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#27C93F'; ctx.beginPath(); ctx.arc(64, 54, 4, 0, Math.PI * 2); ctx.fill();
        const codeColors = ['#38BDF8', '#A78BFA', '#34D399', '#FBBF24', '#94A3B8'];
        for (let r = 0; r < 10; r++) {
            const indent = (r % 3) * 14;
            const barW = 68 + ((r * 37) % 108);
            ctx.fillStyle = codeColors[r % codeColors.length];
            ctx.fillRect(36 + indent, 74 + r * 16, Math.min(barW, 196 - indent), 7);
        }

        // Right 3D telemetry / viewport card
        ctx.fillStyle = 'rgba(15, 23, 42, 0.90)';
        ctx.fillRect(262, 40, 228, 212);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 2;
        ctx.strokeRect(262, 40, 228, 212);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('3D VIEWPORT  •  60 FPS', 276, 62, 198);

        // Stylized wireframe cube graphic
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 2.5;
        ctx.strokeRect(334, 88, 84, 72);
        ctx.strokeStyle = '#A78BFA';
        ctx.strokeRect(352, 74, 84, 72);
        ctx.beginPath();
        ctx.moveTo(334, 88); ctx.lineTo(352, 74);
        ctx.moveTo(418, 88); ctx.lineTo(436, 74);
        ctx.moveTo(334, 160); ctx.lineTo(352, 146);
        ctx.moveTo(418, 160); ctx.lineTo(436, 146);
        ctx.stroke();

        // Bottom performance bars
        for (let b = 0; b < 7; b++) {
            const bh = 18 + ((b * 19) % 34);
            ctx.fillStyle = b === 5 ? '#FF9E2C' : glowHex;
            ctx.fillRect(280 + b * 28, 236 - bh, 18, bh);
        }

        // Bottom app dock
        ctx.fillStyle = 'rgba(30, 41, 59, 0.88)';
        ctx.fillRect(118, h - 42, w - 236, 30);
        const dockColors = ['#38BDF8', '#34D399', '#F472B6', '#FBBF24', '#A78BFA', '#FB7185'];
        for (let i = 0; i < dockColors.length; i++) {
            ctx.fillStyle = dockColors[i];
            ctx.fillRect(136 + i * 42, h - 36, 20, 18);
        }
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.18, metalness: 0.04,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.42,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.space_aluminum;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_laptop_body) matByName.mat_laptop_body.color.set(p.body);
        if (matByName.mat_laptop_trim) matByName.mat_laptop_trim.color.set(p.trim);
        if (matByName.mat_laptop_keycap) matByName.mat_laptop_keycap.color.set(p.keycap);
        if (matByName.mat_laptop_rubber) matByName.mat_laptop_rubber.color.set(p.rubber);
        if (matByName.mat_laptop_hw) matByName.mat_laptop_hw.color.set(p.hw);
        if (matByName.mat_laptop_trackpad) matByName.mat_laptop_trackpad.color.set(p.trackpad);
        if (matByName.mat_laptop_led) {
            matByName.mat_laptop_led.color.set(g);
            setDayEmissive(matByName.mat_laptop_led, g, 0.35);
            setNightEmissive(matByName.mat_laptop_led, g, 1.45);
        }
        if (matByName.mat_laptop_screen_ui) {
            setDayEmissive(matByName.mat_laptop_screen_ui, '#FFFFFF', 0.42);
            setNightEmissive(matByName.mat_laptop_screen_ui, '#FFFFFF', 1.05);
        }
    });

    // ---- 1. Base Unibody Deck & Bottom Feet ----
    const baseBody = markNamedPart(makeMesh(
        'laptop_base_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, L.rCorner, 2, 2.55)),
        matBody
    ));
    baseBody.position.set(0, L.baseBotY + L.baseH * 0.5, 0);
    animGroup.add(baseBody);

    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`laptop_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.5 - 0.032 * kScale), L.standLift, sz * (L.baseD * 0.5 - 0.028 * kScale));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Front thumb scoop trim
    const thumbNotch = makeMesh('laptop_thumb_notch', makeRoundedBox(0.068 * kScale, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.5), matTrim);
    thumbNotch.position.set(0, L.baseTopY - 0.003 * S, L.baseD * 0.5 + 0.001 * S);
    animGroup.add(thumbNotch);

    // ---- 2. Sculpted Keyboard Well, Keycap Rows & Backlight ----
    const kbCenterZ = -0.024 * kScale;
    const kbBed = markNamedPart(makeMesh(
        'laptop_keyboard_bed',
        makeRoundedBox(L.kbW + 0.010 * kScale, 0.008 * S, L.kbD + 0.008 * kScale, 0.004 * S, 1, 2.5),
        matTrim
    ));
    kbBed.position.set(0, L.baseTopY + 0.0005 * S, kbCenterZ);
    animGroup.add(kbBed);

    const kbGlow = makeMesh('laptop_keyboard_glow', makeRoundedBox(L.kbW - 0.006 * kScale, 0.003 * S, L.kbD - 0.006 * kScale, 0.001 * S, 1, 2.4), matLed, false);
    kbGlow.position.set(0, L.baseTopY + 0.0038 * S, kbCenterZ);
    animGroup.add(kbGlow);

    const rowSpec = [
        { zOff: -0.044 * kScale, d: 0.011 * kScale, cols: 12, pad: 0.003 * kScale, tag: 'fn' },
        { zOff: -0.026 * kScale, d: 0.015 * kScale, cols: 12, pad: 0.003 * kScale, tag: 'num' },
        { zOff: -0.008 * kScale, d: 0.015 * kScale, cols: 11, pad: 0.003 * kScale, tag: 'qwe' },
        { zOff: 0.010 * kScale, d: 0.015 * kScale, cols: 10, pad: 0.003 * kScale, tag: 'asd' },
        { zOff: 0.028 * kScale, d: 0.015 * kScale, cols: 9, pad: 0.003 * kScale, tag: 'zxc' }
    ];
    for (const row of rowSpec) {
        const innerW = L.kbW - 0.008 * kScale;
        const segCount = 3;
        const segW = (innerW - (segCount - 1) * 0.004 * kScale) / segCount;
        for (let i = 0; i < segCount; i++) {
            const xPos = -innerW * 0.5 + segW * 0.5 + i * (segW + 0.004 * kScale);
            const cap = makeMesh(
                `laptop_keyrow_${row.tag}_${i + 1}`,
                makeRoundedBox(segW, 0.0055 * S, row.d, 0.002 * S, 1, 2.4),
                matKeycap
            );
            cap.position.set(xPos, L.baseTopY + 0.0055 * S, kbCenterZ + row.zOff);
            animGroup.add(cap);
        }
    }

    // Bottom spacebar & flanking modifier clusters
    const spacebar = markNamedPart(makeMesh('laptop_key_spacebar', makeRoundedBox(0.112 * kScale, 0.0058 * S, 0.015 * kScale, 0.002 * S, 1, 2.4), matKeycap));
    spacebar.position.set(-0.006 * kScale, L.baseTopY + 0.0056 * S, kbCenterZ + 0.046 * kScale);
    const modLeft = makeMesh('laptop_key_mod_l', makeRoundedBox(0.068 * kScale, 0.0055 * S, 0.015 * kScale, 0.002 * S, 1, 2.4), matKeycap);
    modLeft.position.set(-0.100 * kScale, L.baseTopY + 0.0055 * S, kbCenterZ + 0.046 * kScale);
    const modRight = makeMesh('laptop_key_mod_r', makeRoundedBox(0.076 * kScale, 0.0055 * S, 0.015 * kScale, 0.002 * S, 1, 2.4), matKeycap);
    modRight.position.set(0.094 * kScale, L.baseTopY + 0.0055 * S, kbCenterZ + 0.046 * kScale);
    animGroup.add(spacebar, modLeft, modRight);

    // Sculpted Touch ID / Power Key (top-right corner)
    const powerKey = makeMesh('laptop_power_key', makeRoundedBox(0.016 * kScale, 0.0062 * S, 0.013 * kScale, 0.003 * S, 1, 2.5), matHw);
    powerKey.position.set(L.kbW * 0.5 - 0.011 * kScale, L.baseTopY + 0.0058 * S, kbCenterZ - 0.044 * kScale);
    animGroup.add(powerKey);

    // Left & Right Speaker Grilles
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spk = makeMesh(`laptop_speaker_${tag}`, makeRoundedBox(0.018 * kScale, 0.004 * S, L.kbD * 0.94, 0.002 * S, 1, 2.5), matTrim);
        spk.position.set(sgn * (L.kbW * 0.5 + 0.017 * kScale), L.baseTopY + 0.001 * S, kbCenterZ);
        animGroup.add(spk);
    }

    // ---- 3. Haptic Glass Trackpad ----
    const tpZ = 0.072 * kScale;
    const tpRim = makeMesh('laptop_trackpad_rim', makeRoundedBox(L.tpW + 0.008 * kScale, 0.005 * S, L.tpD + 0.008 * kScale, 0.004 * S, 1, 2.5), matHw);
    tpRim.position.set(0, L.baseTopY + 0.0005 * S, tpZ);
    const trackpad = markNamedPart(makeMesh('laptop_trackpad', makeRoundedBox(L.tpW, 0.005 * S, L.tpD, 0.003 * S, 1, 2.5), matTrackpad));
    trackpad.position.set(0, L.baseTopY + 0.0022 * S, tpZ);
    animGroup.add(tpRim, trackpad);

    // ---- 4. Side I/O Ports & Rear Thermal Exhaust Vent ----
    const portY = L.baseBotY + L.baseH * 0.5;
    for (let i = 0; i < 2; i++) {
        const usbcL = makeMesh(`laptop_port_usbc_l_${i + 1}`, makeRoundedBox(0.008 * S, 0.005 * S, 0.014 * kScale, 0.002 * S, 1, 2.4), matTrim);
        usbcL.position.set(L.baseW * 0.5 - 0.001 * S, portY, -0.055 * kScale + i * 0.024 * kScale);
        animGroup.add(usbcL);
    }
    const audioJack = makeMesh('laptop_port_audio', makeLatheProfile([[0, 0], [0.0035 * S, 0], [0.0035 * S, 0.006 * S], [0, 0.006 * S]], 8), matHw);
    audioJack.rotation.z = -Math.PI * 0.5;
    audioJack.position.set(L.baseW * 0.5 - 0.003 * S, portY, -0.004 * kScale);
    animGroup.add(audioJack);

    const hdmiPort = makeMesh('laptop_port_hdmi', makeRoundedBox(0.008 * S, 0.006 * S, 0.022 * kScale, 0.002 * S, 1, 2.4), matTrim);
    hdmiPort.position.set(-L.baseW * 0.5 + 0.001 * S, portY, -0.052 * kScale);
    const sdSlot = makeMesh('laptop_port_sd', makeRoundedBox(0.008 * S, 0.004 * S, 0.028 * kScale, 0.0015 * S, 1, 2.4), matTrim);
    sdSlot.position.set(-L.baseW * 0.5 + 0.001 * S, portY, -0.018 * kScale);
    const chargeLed = makeMesh('laptop_charge_led', makeRoundedBox(0.006 * S, 0.003 * S, 0.006 * S, 0.001 * S, 1, 2.4), matLed, false);
    chargeLed.position.set(-L.baseW * 0.5 + 0.0005 * S, portY, 0.012 * kScale);
    animGroup.add(hdmiPort, sdSlot, chargeLed);

    // Rear exhaust louvers (-Z)
    const rearVent = markNamedPart(makeMesh(
        'laptop_rear_vent',
        makeRecessedPanel(L.baseW * 0.68, L.baseH * 0.66, 0.012 * S, 0.004 * S, 0.006 * S, 0.002 * S, { upAxis: '-z' }),
        matTrim
    ));
    rearVent.position.set(0, portY, -L.baseD * 0.5 + 0.002 * S);
    animGroup.add(rearVent);

    // Twin Hinge Clutch Barrels
    const hingeGeo = makeLatheProfile([[0, -0.026 * kScale], [L.rHinge, -0.026 * kScale], [L.rHinge, 0.026 * kScale], [0, 0.026 * kScale]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const barrel = markNamedPart(makeMesh(`laptop_hinge_${tag}`, hingeGeo, matHw));
        barrel.rotation.z = Math.PI * 0.5;
        barrel.position.set(sgn * (L.baseW * 0.34), L.hingeY, L.hingeZ);
        animGroup.add(barrel);
    }
    hingeGeo.dispose();

    const hingeBridge = makeMesh('laptop_hinge_bridge', makeRoundedBox(L.baseW * 0.56, L.rHinge * 1.4, L.rHinge * 1.5, 0.003 * S, 1, 2.5), matTrim);
    hingeBridge.position.set(0, L.hingeY - 0.001 * S, L.hingeZ);
    animGroup.add(hingeBridge);

    // ---- 5. Articulated Display Lid (lid_pivot -> lid_open_offset) ----
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'hinge_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-L.maxOpenDeg, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAngleRad, 0, 0] });

    const lidShell = markNamedPart(makeMesh(
        'laptop_lid_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, L.rLidCorner, 2, 2.6)),
        matBody
    ));
    lidShell.position.set(0, L.lidThick * 0.5 + 0.002 * S, L.lidD * 0.5);
    lidOff.add(lidShell);

    // Inner display bezel facing -Y (rotates to face +Z when open)
    const bezelW = L.lidW - 0.012 * kScale;
    const bezelD = L.lidD - 0.012 * kScale;
    const lidBezel = markNamedPart(makeMesh(
        'laptop_lid_bezel',
        makeRecessedPanel(bezelW, 0.006 * S, bezelD, 0.011 * kScale, 0.003 * S, 0.002 * S, { upAxis: '-y' }),
        matTrim
    ));
    lidBezel.position.set(0, 0.001 * S, L.lidD * 0.5);
    lidOff.add(lidBezel);

    // Screen panel + 512px OS UI decal + subtle glass layer
    const screenW = bezelW - 0.022 * kScale;
    const screenH = bezelD - 0.026 * kScale;
    const screenPanel = markNamedPart(makeMesh(
        'laptop_screen_panel',
        makeRoundedBox(screenW, 0.004 * S, screenH, 0.001 * S, 1, 2.5),
        matTrim
    ));
    screenPanel.position.set(0, 0.0035 * S, L.lidD * 0.5 + 0.002 * kScale);
    lidOff.add(screenPanel);

    mountSurfaceDecal('laptop_screen_ui', screenPanel, matScreenDecal, [screenW * 0.98, screenH * 0.98], {
        face: '-y', surfaceOffset: 0.0045, clampToHost: true, parent: lidOff
    });

    const screenGlass = makeMesh('laptop_screen_glass', makeRoundedBox(screenW * 0.99, 0.002 * S, screenH * 0.99, 0.001 * S, 1, 2.5), matScreenGlass, false);
    screenGlass.position.set(0, -0.0032 * S, L.lidD * 0.5 + 0.002 * kScale);
    lidOff.add(screenGlass);

    // Top-edge Webcam Notch & Indicator
    const camNotch = makeMesh('laptop_webcam_notch', makeRoundedBox(0.044 * kScale, 0.005 * S, 0.012 * kScale, 0.002 * S, 1, 2.5), matTrim);
    camNotch.position.set(0, 0.0005 * S, L.lidD - 0.012 * kScale);
    const camLens = makeMesh('laptop_webcam_lens', new THREE.SphereGeometry(0.0032 * S, 8, 6), matTrackpad);
    camLens.position.set(0, -0.0018 * S, L.lidD - 0.012 * kScale);
    const camLed = makeMesh('laptop_webcam_led', new THREE.SphereGeometry(0.0018 * S, 6, 5), matLed, false);
    camLed.position.set(0.011 * kScale, -0.0018 * S, L.lidD - 0.012 * kScale);
    lidOff.add(camNotch, camLens, camLed);

    // Back-of-Lid Studio Emblem & Machined Ribs (+Y in lidOff -> -Z when open)
    const lidBackY = L.lidThick + 0.002 * S;
    const emblemRing = markNamedPart(makeMesh(
        'laptop_lid_emblem_ring',
        bakeConvexEdgeHighlight(makeRoundedBox(0.044 * kScale, 0.004 * S, 0.044 * kScale, 0.010 * kScale, 2, 2.5)),
        matHw
    ));
    emblemRing.position.set(0, lidBackY + 0.001 * S, L.lidD * 0.52);
    const emblemCore = makeMesh(
        'laptop_lid_emblem_core',
        makeRoundedBox(0.020 * kScale, 0.004 * S, 0.020 * kScale, 0.005 * kScale, 1, 2.5),
        matLed,
        false
    );
    emblemCore.position.set(0, lidBackY + 0.0024 * S, L.lidD * 0.52);
    lidOff.add(emblemRing, emblemCore);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = makeMesh(`laptop_lid_rib_${tag}`, makeRoundedBox(0.006 * kScale, 0.003 * S, L.lidD * 0.62, 0.002 * S, 1, 2.5), matHw);
        rib.position.set(sgn * (L.lidW * 0.36), lidBackY + 0.0005 * S, L.lidD * 0.50);
        lidOff.add(rib);
    }

    // ---- 6. Optional Ergonomic Aluminum Stand & Plugged USB-C Hub Dongle ----
    if (hasStandAndDongle) {
        const railSpanX = L.baseW * 0.38;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rail = markNamedPart(makeMesh(
                `laptop_stand_rail_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.028 * kScale, L.standLift + 0.006 * S, L.baseD * 0.86, 0.006 * S, 2, 2.5)),
                matHw
            ));
            rail.position.set(sgn * railSpanX, (L.standLift + 0.006 * S) * 0.5, -0.004 * kScale);
            const pad = makeMesh(
                `laptop_stand_pad_${tag}`,
                makeRoundedBox(0.020 * kScale, 0.005 * S, L.baseD * 0.78, 0.002 * S, 1, 2.5),
                matRubber
            );
            pad.position.set(sgn * railSpanX, L.standLift + 0.005 * S, -0.004 * kScale);
            animGroup.add(rail, pad);
        }
        makeStrutBetween(
            'laptop_stand_crossbar_rear',
            [-railSpanX, L.standLift * 0.52, -L.baseD * 0.32],
            [railSpanX, L.standLift * 0.52, -L.baseD * 0.32],
            0.007 * S,
            matTrim,
            { parent: animGroup, embed: 0.010 * S }
        );
        makeStrutBetween(
            'laptop_stand_crossbar_front',
            [-railSpanX, L.standLift * 0.38, L.baseD * 0.24],
            [railSpanX, L.standLift * 0.38, L.baseD * 0.24],
            0.006 * S,
            matTrim,
            { parent: animGroup, embed: 0.010 * S }
        );

        // Plugged-in side USB-C multiport hub dongle (+X side)
        const hubX = L.baseW * 0.5 + 0.056 * kScale;
        const hubZ = -0.026 * kScale;
        const hubBody = markNamedPart(makeMesh(
            'laptop_usbc_hub',
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * kScale, 0.014 * S, 0.096 * kScale, 0.005 * S, 2, 2.5)),
            matBody
        ));
        hubBody.position.set(hubX, 0.007 * S, hubZ);
        const hubLed = makeMesh('laptop_usbc_hub_led', makeRoundedBox(0.005 * S, 0.003 * S, 0.008 * S, 0.001 * S, 1, 2.4), matLed, false);
        hubLed.position.set(hubX, 0.0145 * S, hubZ + 0.030 * kScale);
        const hubPlug = makeMesh('laptop_usbc_plug', makeRoundedBox(0.016 * S, 0.007 * S, 0.012 * kScale, 0.002 * S, 1, 2.4), matTrim);
        hubPlug.position.set(L.baseW * 0.5 + 0.005 * S, portY, -0.055 * kScale);
        animGroup.add(hubBody, hubLed, hubPlug);

        const cablePts = [
            [L.baseW * 0.5 + 0.008 * S, portY, -0.055 * kScale],
            [L.baseW * 0.5 + 0.032 * kScale, portY * 0.72, -0.070 * kScale],
            [hubX, 0.014 * S, hubZ - 0.058 * kScale],
            [hubX, 0.008 * S, hubZ - 0.042 * kScale]
        ];
        const cableMesh = makeMesh('laptop_usbc_cable', makeTaperedTube(cablePts, 0.0032 * S, 12, 8), matRubber);
        animGroup.add(cableMesh);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.baseTopY, 0.04 * kScale], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.baseTopY + 0.01 * S, -0.02 * kScale], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', lidOff, [0, L.lidThick + 0.002 * S, L.lidD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_laptop_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidOff, { name: 'col_laptop_lid', type: 'box', parentNode: lidOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}