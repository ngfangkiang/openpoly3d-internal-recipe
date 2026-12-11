// Asset: rgb_gaming_mousepad | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial RGB wireless-charging gaming mousepad with rear USB-C hub, ergonomic wrist rest, and cable bungee.

export const meta = {
    id: 'rgb_gaming_mousepad',
    name: 'RGB Wireless Gaming Mousepad',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'desk_mat', 'wireless_charger'],
    sceneTags: ['mousepad', 'desk_mat', 'gaming', 'office_tech', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyber', options: ['obsidian_cyber', 'frost_minimal', 'artisan_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        padWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.68, max: 1.24, step: 0.14 },
        hasWristRest: { type: 'boolean', group: 'structure', default: true },
        hasCableBungee: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Pro Desk Mat',
            values: { colorway: 'obsidian_cyber', accentColor: '', padWidth: 0.96, hasWristRest: true, hasCableBungee: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Frost Compact Pad',
            values: { colorway: 'frost_minimal', accentColor: '', padWidth: 0.68, hasWristRest: false, hasCableBungee: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'XL Esports Command Mat',
            values: { colorway: 'obsidian_cyber', accentColor: '#FF3B6B', padWidth: 1.24, hasWristRest: true, hasCableBungee: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night RGB Underglow',
            values: { colorway: 'obsidian_cyber', accentColor: '#00E5FF', padWidth: 0.96, hasWristRest: true, hasCableBungee: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Artisan Studio Mat',
            values: { colorway: 'artisan_walnut', accentColor: '#FF9E2C', padWidth: 1.10, hasWristRest: false, hasCableBungee: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wireless_ergonomic_mouse', 'mechanical_rgb_keyboard', 'studio_headphone_stand', 'usb_c_desk_hub'],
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

    const colorway = pick(options.colorway, ['obsidian_cyber', 'frost_minimal', 'artisan_walnut'], 'obsidian_cyber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const padWidth = clamp(options.padWidth, 0.68, 1.24, 0.96);
    const hasWristRest = options.hasWristRest !== undefined ? Boolean(options.hasWristRest) : true;
    const hasCableBungee = options.hasCableBungee !== undefined ? Boolean(options.hasCableBungee) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, padWidth, hasWristRest, hasCableBungee, nightMode, scale: S });

    const PALETTES = {
        obsidian_cyber: { surface: '#252B36', rubber: '#181C24', metal: '#B8C4D0', cushion: '#2E3542', inlay: '#1E242E', glow: '#00E5FF' },
        frost_minimal: { surface: '#DCE4EE', rubber: '#4E5664', metal: '#C6D1DC', cushion: '#C9D3E0', inlay: '#EDF2F7', glow: '#2F6FD6' },
        artisan_walnut: { surface: '#3A4642', rubber: '#2B221D', metal: '#D4A24C', cushion: '#5A3A22', inlay: '#2C3330', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        padW: padWidth * S,
        padD: 0.56 * S,
        footH: 0.008 * S,
        baseH: 0.022 * S,
        rimH: 0.014 * S,
        surfaceH: 0.014 * S,
        surfaceTopY: 0.042 * S,
        hubW: 0.24 * S,
        hubH: 0.046 * S,
        hubD: 0.072 * S,
        rQiOuter: 0.115 * S,
        rQiInner: 0.094 * S,
        qiX: padWidth * 0.30 * S,
        qiZ: -0.02 * S,
        wristW: Math.min(padWidth * 0.54, 0.56) * S,
        wristH: 0.036 * S,
        wristD: 0.105 * S,
        bungeeH: 0.21 * S,
        labelY: (hasCableBungee ? 0.34 : 0.19) * S
    });

    const matSurface = makeMat('mat_pad_surface', 'primary_surface', {
        color: pal.surface, roughness: 0.78, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_pad_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCushion = makeMat('mat_pad_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matInlay = makeMat('mat_pad_inlay', 'glass_clear', {
        color: pal.inlay, roughness: 0.12, metalness: 0.12, hdrClearcoat: 0.85
    });
    const matLightGuide = makeMat('mat_pad_lightguide', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.20 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_surface) matByName.mat_pad_surface.color.set(p.surface);
        if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
        if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
        if (matByName.mat_pad_cushion) matByName.mat_pad_cushion.color.set(p.cushion);
        if (matByName.mat_pad_inlay) matByName.mat_pad_inlay.color.set(p.inlay);
        if (matByName.mat_pad_lightguide) {
            matByName.mat_pad_lightguide.color.set(g);
            setDayEmissive(matByName.mat_pad_lightguide, g, 0.22);
            setNightEmissive(matByName.mat_pad_lightguide, g, 1.20);
        }
        if (matByName.mat_pad_glow) {
            matByName.mat_pad_glow.color.set(g);
            setDayEmissive(matByName.mat_pad_glow, g, 0.35);
            setNightEmissive(matByName.mat_pad_glow, g, 1.50);
        }
    });

    // Primary 3-tier stepped mousepad sandwich (zero coplanar faces)
    const rubberBase = markNamedPart(makeMesh(
        'mousepad_rubber_base',
        makeRoundedBox(L.padW, L.baseH, L.padD, 0.022 * S, 3, roleProfile.smoothness),
        matRubber
    ));
    rubberBase.position.set(0, L.footH + L.baseH * 0.5 - 0.002 * S, 0);
    animGroup.add(rubberBase);

    const lightGuide = markNamedPart(makeMesh(
        'mousepad_rgb_lightguide',
        makeRoundedBox(L.padW - 0.012 * S, L.rimH, L.padD - 0.012 * S, 0.018 * S, 3, roleProfile.smoothness),
        matLightGuide
    ));
    lightGuide.position.set(0, L.footH + L.baseH + L.rimH * 0.5 - 0.006 * S, 0);
    animGroup.add(lightGuide);

    const weaveSurface = markNamedPart(makeMesh(
        'mousepad_weave_surface',
        makeRoundedBox(L.padW - 0.036 * S, L.surfaceH, L.padD - 0.036 * S, 0.014 * S, 3, roleProfile.smoothness),
        matSurface
    ));
    weaveSurface.position.set(0, L.surfaceTopY - L.surfaceH * 0.5, 0);
    animGroup.add(weaveSurface);

    // Tracking zone tactical grid & brand graphic decal (positioned clear of Qi dock)
    const matSurfaceDecal = makeCanvasDecal('mat_pad_surface_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.globalAlpha = 0.45;
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.globalAlpha = 0.22;
        ctx2d.lineWidth = 2;
        for (let i = 1; i < 6; i++) {
            const x = (w / 6) * i;
            ctx2d.beginPath(); ctx2d.moveTo(x, 24); ctx2d.lineTo(x, h - 24); ctx2d.stroke();
        }
        for (let j = 1; j < 4; j++) {
            const y = (h / 4) * j;
            ctx2d.beginPath(); ctx2d.moveTo(24, y); ctx2d.lineTo(w - 24, y); ctx2d.stroke();
        }
        ctx2d.globalAlpha = 0.85;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 48, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 - 72, h * 0.5); ctx2d.lineTo(w * 0.5 - 32, h * 0.5);
        ctx2d.moveTo(w * 0.5 + 32, h * 0.5); ctx2d.lineTo(w * 0.5 + 72, h * 0.5);
        ctx2d.moveTo(w * 0.5, h * 0.5 - 72); ctx2d.lineTo(w * 0.5, h * 0.5 - 32);
        ctx2d.moveTo(w * 0.5, h * 0.5 + 32); ctx2d.lineTo(w * 0.5, h * 0.5 + 72);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('PRO-TRACK 1000HZ', 38, h - 38, w - 76);
    }, { width: 512, height: 384, roughness: 0.72, metalness: 0.04 });

    const decalW = Math.max(0.28 * S, L.padW * 0.52);
    const decalD = L.padD * 0.68;
    const decalOffsetX = -L.padW * 0.16;
    mountSurfaceDecal('mousepad_surface_decal', weaveSurface, matSurfaceDecal, [decalW, decalD], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [decalOffsetX, 0], parent: animGroup
    });

    // Non-slip underside feet, corner guards & side trim rails
    const footGeo = makeRoundedBox(0.085 * S, L.footH, 0.085 * S, 0.004 * S, 2, 2.5);
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, 0.052 * S, 0.010 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`pad_grip_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * (L.padW * 0.5 - 0.075 * S), L.footH * 0.5, sz * (L.padD * 0.5 - 0.075 * S));
            const bumper = makeMesh(`mousepad_corner_bumper_${tag}`, bumperGeo, matMetal);
            bumper.position.set(sx * (L.padW * 0.5 - 0.022 * S), L.footH + L.baseH * 0.72, sz * (L.padD * 0.5 - 0.022 * S));
            animGroup.add(foot, bumper);
        }
        const sideRail = makeMesh(
            `pad_side_trim_${sx > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, L.padD * 0.66, 0.005 * S, 2, 2.6)),
            matMetal
        );
        sideRail.position.set(sx * (L.padW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.55, 0);
        animGroup.add(sideRail);
    }
    footGeo.dispose();
    bumperGeo.dispose();

    // Rear USB-C control hub with recessed port bay & tactile controls (BACK 3/4 polish)
    const hubZ = -L.padD * 0.5 + L.hubD * 0.34;
    const hubY = L.footH + L.hubH * 0.5 + 0.006 * S;
    const hubHousing = markNamedPart(makeMesh(
        'hub_main_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.012 * S, 2, 2.55)),
        matMetal
    ));
    hubHousing.position.set(-L.padW * 0.14, hubY, hubZ);
    animGroup.add(hubHousing);

    const hubPortBay = markNamedPart(makeMesh(
        'hub_rear_port_bay',
        makeRecessedPanel(L.hubW * 0.68, L.hubH * 0.56, 0.018 * S, 0.010 * S, 0.012 * S, 0.004 * S),
        matRubber
    ));
    hubPortBay.rotation.y = Math.PI;
    hubPortBay.position.set(-L.padW * 0.14, hubY, hubZ - L.hubD * 0.5 + 0.004 * S);
    animGroup.add(hubPortBay);

    const usbcCollar = makeMesh(
        'hub_usbc_port_collar',
        makeRoundedBox(0.036 * S, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.6),
        matMetal
    );
    usbcCollar.position.set(-L.padW * 0.14, hubY, hubZ - L.hubD * 0.5 - 0.002 * S);
    animGroup.add(usbcCollar);

    const strainGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.013 * S, 0.012 * S], [0.010 * S, 0.026 * S],
        [0.008 * S, 0.042 * S], [0, 0.042 * S]
    ], 10);
    const strainRelief = makeMesh('hub_strain_relief', strainGeo, matRubber);
    strainRelief.rotation.x = -Math.PI * 0.5;
    strainRelief.position.set(-L.padW * 0.14, hubY, hubZ - L.hubD * 0.5 - 0.004 * S);
    animGroup.add(strainRelief);
    strainGeo.dispose();

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.012 * S, 0.022 * S, 0.004 * S, 2, 2.6));
    const modeBtn = markNamedPart(makeMesh('hub_mode_button', btnGeo, matRubber));
    modeBtn.position.set(-L.padW * 0.14 - 0.056 * S, hubY + L.hubH * 0.5 + 0.002 * S, hubZ);
    const brightBtn = makeMesh('hub_brightness_button', btnGeo, matRubber);
    brightBtn.position.set(-L.padW * 0.14 - 0.010 * S, hubY + L.hubH * 0.5 + 0.002 * S, hubZ);
    animGroup.add(modeBtn, brightBtn);
    btnGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const led = makeMesh(`hub_status_led_${i + 1}`, ledGeo, matGlow, false);
        led.position.set(-L.padW * 0.14 + (0.036 + i * 0.024) * S, hubY + L.hubH * 0.5 + 0.003 * S, hubZ);
        animGroup.add(led);
    }
    ledGeo.dispose();

    // Integrated Qi wireless charging dock + energy core pivot
    const qiBezelGeo = makeLatheProfile([
        [0, 0], [L.rQiOuter, 0.010 * S],
        [L.rQiOuter - 0.008 * S, 0.016 * S], [L.rQiInner, 0.016 * S],
        [L.rQiInner, 0.008 * S], [0, 0.008 * S]
    ], 20);
    const qiBezel = markNamedPart(makeMesh('qi_bezel_ring', qiBezelGeo, matMetal));
    qiBezel.position.set(L.qiX, L.surfaceTopY - 0.004 * S, L.qiZ);
    animGroup.add(qiBezel);
    qiBezelGeo.dispose();

    const qiInlayGeo = makeLatheProfile([
        [0, 0], [L.rQiInner - 0.002 * S, 0], [L.rQiInner - 0.002 * S, 0.012 * S],
        [L.rQiInner - 0.008 * S, 0.015 * S], [0, 0.015 * S]
    ], 20);
    const qiInlay = markNamedPart(makeMesh('qi_pad_inlay', qiInlayGeo, matInlay));
    qiInlay.position.set(L.qiX, L.surfaceTopY - 0.001 * S, L.qiZ);
    animGroup.add(qiInlay);
    qiInlayGeo.dispose();

    const matQiDecal = makeCanvasDecal('mat_qi_coil_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.lineWidth = 4;
        ctx2d.setLineDash([14, 10]);
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + 8, cy - 42);
        ctx2d.lineTo(cx - 24, cy + 4);
        ctx2d.lineTo(cx - 2, cy + 4);
        ctx2d.lineTo(cx - 10, cy + 42);
        ctx2d.lineTo(cx + 24, cy - 4);
        ctx2d.lineTo(cx + 2, cy - 4);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('15W QI', cx, h - 34, w * 0.6);
    }, {
        size: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    const qiDecalDiam = L.rQiInner * 1.74;
    mountSurfaceDecal('qi_decal_face', qiInlay, matQiDecal, [qiDecalDiam, qiDecalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.qiX, L.surfaceTopY + 0.022 * S, L.qiZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.85 }
    }));
    const qiRingGeo = new THREE.TorusGeometry(L.rQiInner * 0.86, 0.0045 * S, 8, 24);
    const qiRingMesh = makeMesh('qi_energy_ring', qiRingGeo, matGlow, false);
    qiRingMesh.rotation.x = Math.PI * 0.5;
    const qiCoreGem = makeMesh('qi_core_pulse_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0))), matGlow, false);
    qiCoreGem.position.set(0, 0.010 * S, 0);
    corePivot.add(qiRingMesh, qiCoreGem);
    qiRingGeo.dispose();

    // Optional ergonomic gel wrist rest along front (+Z) edge
    if (hasWristRest) {
        const wristX = -L.padW * 0.14;
        const wristZ = L.padD * 0.5 + L.wristD * 0.36;
        const wristTray = markNamedPart(makeMesh(
            'wrist_rest_base_tray',
            makeRoundedBox(L.wristW, 0.014 * S, L.wristD, 0.008 * S, 2, 2.55),
            matRubber
        ));
        wristTray.position.set(wristX, 0.007 * S, wristZ);

        const wristCushion = markNamedPart(makeMesh(
            'wrist_rest_gel_cushion',
            makeRoundedBox(L.wristW - 0.016 * S, L.wristH, L.wristD - 0.016 * S, 0.016 * S, 3, 2.25),
            matCushion
        ));
        wristCushion.position.set(wristX, 0.010 * S + L.wristH * 0.5, wristZ);
        animGroup.add(wristTray, wristCushion);

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.wristH * 0.72, L.wristD * 0.76, 0.006 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            const cap = makeMesh(`wrist_rest_seam_${sx > 0 ? 'l' : 'r'}`, capGeo, matMetal);
            cap.position.set(wristX + sx * (L.wristW * 0.5 - 0.006 * S), 0.010 * S + L.wristH * 0.42, wristZ);
            animGroup.add(cap);
        }
        capGeo.dispose();

        const wristBadge = makeMesh('wrist_rest_center_badge', makeRoundedBox(0.056 * S, 0.014 * S, 0.010 * S, 0.003 * S, 2, 2.6), matMetal);
        mountOnBounds(wristBadge, wristTray, '+z', 0.002 * S, [0, 0.004 * S, 0], animGroup);
    }

    // Optional spring cable bungee tower at rear-left edge
    if (hasCableBungee) {
        const bx = L.qiX;
        const bz = -L.padD * 0.5 + 0.036 * S;
        const bungeeBase = markNamedPart(makeMesh(
            'bungee_base_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.088 * S, 0.014 * S, 2, 2.55)),
            matMetal
        ));
        bungeeBase.position.set(bx, L.footH + 0.024 * S, bz);
        animGroup.add(bungeeBase);

        const collarGeo = makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.026 * S, 0.022 * S], [0.018 * S, 0.034 * S], [0, 0.034 * S]
        ], 12);
        const bungeeCollar = makeMesh('bungee_base_collar', collarGeo, matRubber);
        bungeeCollar.position.set(bx, L.footH + 0.042 * S, bz);
        animGroup.add(bungeeCollar);
        collarGeo.dispose();

        const armPts = [
            [bx, L.footH + 0.064 * S, bz],
            [bx - 0.010 * S, L.footH + 0.135 * S, bz + 0.024 * S],
            [bx - 0.026 * S, L.footH + L.bungeeH, bz + 0.082 * S]
        ];
        const bungeeArm = markNamedPart(makeMesh(
            'bungee_spring_arm',
            makeTaperedTube(armPts, [0.014 * S, 0.011 * S, 0.0085 * S], 14, 8),
            matRubber
        ));
        animGroup.add(bungeeArm);

        const rBand = 0.014 * S;
        const bandGeo = new THREE.TorusGeometry(rBand, 0.004 * S, 8, 16);
        const band1 = makeMesh('bungee_arm_ring_1', bandGeo, matMetal);
        band1.position.set(bx - 0.006 * S, L.footH + 0.110 * S, bz + 0.014 * S);
        band1.rotation.set(Math.PI * 0.42, 0, 0.12);
        const band2 = makeMesh('bungee_arm_ring_2', bandGeo, matMetal);
        band2.position.set(bx - 0.016 * S, L.footH + 0.162 * S, bz + 0.042 * S);
        band2.rotation.set(Math.PI * 0.34, 0, 0.16);
        animGroup.add(band1, band2);
        bandGeo.dispose();

        const clipHead = markNamedPart(makeMesh(
            'bungee_clip_head',
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.044 * S, 0.008 * S, 2, 2.55)),
            matMetal
        ));
        clipHead.position.set(bx - 0.028 * S, L.footH + L.bungeeH + 0.004 * S, bz + 0.090 * S);
        animGroup.add(clipHead);

        const cablePts = [
            [-L.padW * 0.14 + 0.08 * S, hubY, hubZ - L.hubD * 0.40],
            [bx * 0.45, hubY + 0.024 * S, bz - 0.018 * S],
            [bx - 0.014 * S, L.footH + 0.14 * S, bz + 0.012 * S],
            [bx - 0.028 * S, L.footH + L.bungeeH, bz + 0.086 * S]
        ];
        const braidedCable = makeMesh(
            'bungee_cable_loop',
            makeTaperedTube(cablePts, [0.0065 * S, 0.006 * S, 0.006 * S, 0.006 * S], 16, 8),
            matCushion
        );
        animGroup.add(braidedCable);
    }

    addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('tabletop_center', animGroup, [decalOffsetX, L.surfaceTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_mousepad_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}