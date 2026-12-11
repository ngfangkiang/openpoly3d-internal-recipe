// Asset: digital_drawing_tablet | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Pro Pen Display with Machined Tilt Easel, Rotary Express Dial & Pressure Stylus
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'digital_drawing_tablet',
    name: 'Pro Digital Drawing Tablet',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'adjustable_easel', 'stylus_dock'],
    sceneTags: ['tablet', 'drawing_tablet', 'pen_display', 'stylus', 'creator', 'product', 'showcase', 'apple_minimal_saas'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'space_graphite', options: ['space_graphite', 'studio_silver', 'midnight_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        screenAspect: { type: 'number', group: 'proportion', default: 1.55, min: 1.35, max: 1.75, step: 0.05 },
        hasPenStand: { type: 'boolean', group: 'structure', default: true },
        tiltAngle: { type: 'number', group: 'state', default: 28, min: 18, max: 52, step: 2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Space Graphite Studio', values: { colorway: 'space_graphite', accentColor: '', screenAspect: 1.55, hasPenStand: true, tiltAngle: 28, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Silver Slate', values: { colorway: 'studio_silver', accentColor: '', screenAspect: 1.35, hasPenStand: false, tiltAngle: 20, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ultrawide Cobalt Pro', values: { colorway: 'midnight_cobalt', accentColor: '', screenAspect: 1.75, hasPenStand: true, tiltAngle: 44, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Late Night Canvas', values: { colorway: 'space_graphite', accentColor: '#00E5FF', screenAspect: 1.60, hasPenStand: true, tiltAngle: 34, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Upright Display Mode', values: { colorway: 'studio_silver', accentColor: '#FF9E2C', screenAspect: 1.55, hasPenStand: false, tiltAngle: 48, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['studio_condenser_mic', 'ergonomic_creator_desk', 'wireless_macro_pad', 'color_calibrated_monitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['space_graphite', 'studio_silver', 'midnight_cobalt'], 'space_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const screenAspect = clamp(options.screenAspect, 1.35, 1.75, 1.55);
    const hasPenStand = options.hasPenStand !== undefined ? Boolean(options.hasPenStand) : true;
    const tiltAngle = clamp(options.tiltAngle, 18, 52, 28);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, screenAspect, hasPenStand, tiltAngle, nightMode, scale: S });

    const PALETTES = {
        space_graphite: { chassis: '#3C424D', bezel: '#1D2129', rubber: '#262A32', trim: '#B8C4D0', dial: '#D4A24C', glow: '#00E5FF' },
        studio_silver: { chassis: '#CFD7E0', bezel: '#232832', rubber: '#333944', trim: '#8F9AA8', dial: '#2F6FD6', glow: '#FF9E2C' },
        midnight_cobalt: { chassis: '#283854', bezel: '#161C28', rubber: '#202634', trim: '#A8B9CE', dial: '#00C8E8', glow: '#38E8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.space_graphite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const tabHVal = 0.62 * S;
    const tabWVal = tabHVal * screenAspect;
    const footHVal = 0.014 * S;
    const baseHVal = 0.048 * S;
    const baseTopYVal = footHVal + baseHVal;

    const L = strictLayout({
        S,
        tabW: tabWVal,
        tabH: tabHVal,
        tabD: 0.042 * S,
        expressZoneW: 0.13 * S,
        screenW: tabWVal - 0.20 * S,
        screenH: tabHVal - 0.10 * S,
        footH: footHVal,
        baseW: tabWVal * 0.72,
        baseH: baseHVal,
        baseD: 0.48 * S,
        baseCenterZ: -0.04 * S,
        baseTopY: baseTopYVal,
        hingeY: baseTopYVal + 0.30 * S,
        hingeZ: -0.05 * S,
        armSpanX: tabWVal * 0.21,
        tabCenterZOff: 0.052 * S,
        rDial: 0.044 * S,
        rStylus: 0.011 * S,
        stylusLen: 0.34 * S,
        backTiltRad: ((90 - tiltAngle) * Math.PI) / 180
    });

    const matChassis = makeMat('mat_tablet_chassis', 'metal_hardware', {
        color: pal.chassis, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBezel = makeMat('mat_tablet_bezel', 'primary_surface', {
        color: pal.bezel, roughness: 0.42, metalness: 0.08, hdrClearcoat: 0.45
    });
    const matRubber = makeMat('mat_tablet_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_tablet_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDial = makeMat('mat_tablet_dial', 'metal_hardware', {
        color: pal.dial, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_tablet_glass', 'glass_clear', {
        color: '#DCEEFF', roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.18, depthWrite: false
    });
    const matGlow = makeMat('mat_tablet_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.space_graphite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tablet_chassis) matByName.mat_tablet_chassis.color.set(p.chassis);
        if (matByName.mat_tablet_bezel) matByName.mat_tablet_bezel.color.set(p.bezel);
        if (matByName.mat_tablet_rubber) matByName.mat_tablet_rubber.color.set(p.rubber);
        if (matByName.mat_tablet_trim) matByName.mat_tablet_trim.color.set(p.trim);
        if (matByName.mat_tablet_dial) matByName.mat_tablet_dial.color.set(p.dial);
        if (matByName.mat_tablet_glow) {
            matByName.mat_tablet_glow.color.set(g);
            setDayEmissive(matByName.mat_tablet_glow, g, 0.32);
            setNightEmissive(matByName.mat_tablet_glow, g, 1.50);
        }
    });

    const matScreen = makeCanvasDecal('mat_tablet_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.fillStyle = '#1E2430';
        ctx2d.fillRect(0, 0, w, 28);
        ctx2d.fillStyle = '#E6EDF7';
        ctx2d.font = 'bold 13px sans-serif';
        ctx2d.fillText('STUDIO CANVAS PRO  |  4K 10-BIT', 16, 19, w - 140);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w - 96, 9, 78, 10);

        ctx2d.fillStyle = '#1B202B';
        ctx2d.fillRect(0, 28, 56, h - 28);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i === 1 ? glowHex : '#323B4D';
            ctx2d.fillRect(14, 46 + i * 38, 28, 24);
        }

        const rightX = w - 106;
        ctx2d.fillStyle = '#1B202B';
        ctx2d.fillRect(rightX, 28, 106, h - 28);
        const wheelCx = rightX + 53, wheelCy = 84;
        const ringColors = ['#FF4D6D', '#FF9E2C', '#FFD166', '#3FB950', '#00E5FF', '#6C63FF'];
        for (let i = 0; i < ringColors.length; i++) {
            ctx2d.beginPath();
            ctx2d.strokeStyle = ringColors[i];
            ctx2d.lineWidth = 10;
            ctx2d.arc(wheelCx, wheelCy, 28, (i * Math.PI) / 3, ((i + 1) * Math.PI) / 3);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#252C3B';
        ctx2d.fillRect(rightX + 10, 134, 86, 168);
        const layerNames = ['FX GLOW', 'LINE ART', 'BASE INK', 'SKETCH'];
        for (let i = 0; i < layerNames.length; i++) {
            const ly = 144 + i * 38;
            ctx2d.fillStyle = i === 1 ? '#2F4668' : '#1D222E';
            ctx2d.fillRect(rightX + 16, ly, 74, 28);
            ctx2d.fillStyle = i === 1 ? glowHex : '#9AA6BA';
            ctx2d.font = 'bold 10px sans-serif';
            ctx2d.fillText(layerNames[i], rightX + 22, ly + 18, 62);
        }

        const cx = 68, cy = 42, cw = rightX - 80, ch = h - 56;
        const grad = ctx2d.createLinearGradient(cx, cy, cx, cy + ch);
        grad.addColorStop(0, '#1D2B4A');
        grad.addColorStop(0.58, '#4E3B6E');
        grad.addColorStop(1, '#F08C55');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(cx, cy, cw, ch);

        ctx2d.beginPath();
        ctx2d.fillStyle = '#FFF3C4';
        ctx2d.arc(cx + cw * 0.62, cy + ch * 0.38, 34, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.beginPath();
        ctx2d.fillStyle = '#242A44';
        ctx2d.moveTo(cx, cy + ch);
        ctx2d.lineTo(cx + cw * 0.28, cy + ch * 0.44);
        ctx2d.lineTo(cx + cw * 0.56, cy + ch * 0.72);
        ctx2d.lineTo(cx + cw * 0.82, cy + ch * 0.36);
        ctx2d.lineTo(cx + cw, cy + ch * 0.66);
        ctx2d.lineTo(cx + cw, cy + ch);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + cw * 0.14, cy + ch * 0.68);
        ctx2d.bezierCurveTo(cx + cw * 0.34, cy + ch * 0.24, cx + cw * 0.64, cy + ch * 0.76, cx + cw * 0.84, cy + ch * 0.28);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 2;
        ctx2d.beginPath();
        ctx2d.arc(cx + cw * 0.60, cy + ch * 0.52, 12, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.14, metalness: 0.04,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.10
    });

    const matPlaque = makeCanvasDecal('mat_tablet_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('PEN DISPLAY 24 PRO', 28, h * 0.44, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillText('8192 LEVELS  ·  60° TILT  ·  USB-C', 28, h * 0.76, w - 56);
    }, {
        width: 512, height: 128, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const basePlinth = markNamedPart(makeMesh(
        'tablet_base_plinth',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, 3, roleProfile.smoothness),
        matChassis
    ));
    basePlinth.position.set(0, L.footH + L.baseH * 0.5, L.baseCenterZ);
    animGroup.add(basePlinth);

    const baseRubberPad = makeMesh(
        'tablet_base_top_pad',
        makeRoundedBox(L.baseW * 0.86, 0.008 * S, L.baseD * 0.78, 0.004 * S, 2, 2.5),
        matRubber
    );
    baseRubberPad.position.set(0, L.baseTopY + 0.002 * S, L.baseCenterZ);
    animGroup.add(baseRubberPad);

    const footGeo = makeRoundedBox(0.085 * S, L.footH + 0.008 * S, 0.085 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`tablet_base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.40), (L.footH + 0.008 * S) * 0.5, L.baseCenterZ + sz * (L.baseD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const rearCounterweight = markNamedPart(makeMesh(
        'tablet_base_counterweight',
        makeRoundedBox(L.baseW * 0.64, 0.036 * S, 0.12 * S, 0.012 * S, 2, 2.5),
        matBezel
    ));
    rearCounterweight.position.set(0, L.baseTopY + 0.012 * S, L.baseCenterZ - L.baseD * 0.34);
    const rearHubBay = makeMesh(
        'tablet_base_io_hub',
        makeRecessedPanel(L.baseW * 0.42, 0.028 * S, 0.036 * S, 0.008 * S, 0.020 * S, 0.004 * S),
        matRubber
    );
    rearHubBay.rotation.y = Math.PI;
    rearHubBay.position.set(0, L.baseTopY + 0.012 * S, L.baseCenterZ - L.baseD * 0.46);
    animGroup.add(rearCounterweight, rearHubBay);

    const plaqueHousing = markNamedPart(makeMesh(
        'tablet_spec_plaque_bezel',
        makeRoundedBox(0.24 * S, 0.036 * S, 0.022 * S, 0.006 * S, 2, 2.6),
        matBezel
    ));
    mountOnBounds(plaqueHousing, basePlinth, '+z', 0.008 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('tablet_spec_plaque_face', plaqueHousing, matPlaque, [0.21 * S, 0.026 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const footAnchor = [sgn * L.armSpanX, L.baseTopY - 0.004 * S, L.baseCenterZ - 0.06 * S];
        const hingeAnchor = [sgn * L.armSpanX, L.hingeY, L.hingeZ];
        const armBaseCollar = makeMesh(
            `tablet_easel_collar_${tag}`,
            makeRoundedBox(0.064 * S, 0.028 * S, 0.095 * S, 0.008 * S, 2, 2.5),
            matTrim
        );
        armBaseCollar.position.set(footAnchor[0], L.baseTopY + 0.010 * S, footAnchor[2]);
        animGroup.add(armBaseCollar);
        makeStrutBetween(`tablet_easel_arm_${tag}`, footAnchor, hingeAnchor, [0.022 * S, 0.018 * S], matChassis, {
            parent: animGroup, embed: 0.018 * S, radialSeg: 10
        });
        makeStrutBetween(
            `tablet_easel_brace_${tag}`,
            [sgn * L.armSpanX, L.baseTopY + 0.008 * S, L.baseCenterZ - L.baseD * 0.34],
            [sgn * L.armSpanX, L.hingeY - 0.07 * S, L.hingeZ - 0.01 * S],
            0.012 * S, matTrim, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
        );
    }

    const hingeBarrelLen = L.armSpanX * 2.22;
    const barrelGeo = makeLatheProfile([
        [0, -hingeBarrelLen * 0.5],
        [0.024 * S, -hingeBarrelLen * 0.5],
        [0.028 * S, -hingeBarrelLen * 0.44],
        [0.028 * S, hingeBarrelLen * 0.44],
        [0.024 * S, hingeBarrelLen * 0.5],
        [0, hingeBarrelLen * 0.5]
    ], 14);
    const hingeBarrel = markNamedPart(makeMesh('tablet_hinge_barrel', barrelGeo, matTrim));
    hingeBarrel.rotation.z = -Math.PI * 0.5;
    hingeBarrel.position.set(0, L.hingeY, L.hingeZ);
    animGroup.add(hingeBarrel);
    barrelGeo.dispose();

    const displayPivot = markNamedPart(mountPivotAtLocal('display_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'easel_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-40, 20] }, defaultOpenRatio: (tiltAngle - 18) / 34
    }));
    const displayOff = makeOffsetGroup(displayPivot, 'display_tilt_offset', { rot: [-L.backTiltRad, 0, 0] });

    const hingeBridge = makeMesh(
        'tablet_hinge_bridge',
        makeRoundedBox(L.armSpanX * 1.45, 0.11 * S, L.tabCenterZOff + 0.018 * S, 0.012 * S, 2, 2.5),
        matChassis
    );
    hingeBridge.position.set(0, 0, L.tabCenterZOff * 0.5 - 0.005 * S);
    displayOff.add(hingeBridge);

    const chassis = markNamedPart(makeMesh(
        'tablet_chassis_body',
        makeRoundedBox(L.tabW, L.tabH, L.tabD, 0.026 * S, 3, 2.6),
        matChassis
    ));
    chassis.position.set(0, 0, L.tabCenterZOff);
    displayOff.add(chassis);

    const frontBezel = markNamedPart(makeMesh(
        'tablet_front_bezel',
        makeRoundedBox(L.tabW - 0.024 * S, L.tabH - 0.024 * S, 0.014 * S, 0.018 * S, 2, 2.6),
        matBezel
    ));
    frontBezel.position.set(0, 0, L.tabCenterZOff + L.tabD * 0.5 + 0.001 * S);
    displayOff.add(frontBezel);

    const screenX = L.expressZoneW * 0.42;
    const screenBacking = markNamedPart(makeMesh(
        'tablet_screen_backing',
        makeRoundedBox(L.screenW + 0.016 * S, L.screenH + 0.016 * S, 0.008 * S, 0.004 * S, 1, 2.6),
        matBezel
    ));
    screenBacking.position.set(screenX, 0, L.tabCenterZOff + L.tabD * 0.5 + 0.007 * S);
    displayOff.add(screenBacking);

    mountSurfaceDecal('tablet_screen_canvas', screenBacking, matScreen, [L.screenW, L.screenH], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: displayOff
    });

    const glassSheet = makeMesh(
        'tablet_optical_glass',
        makeRoundedBox(L.screenW + 0.012 * S, L.screenH + 0.012 * S, 0.004 * S, 0.002 * S, 1, 2.6),
        matGlass, false
    );
    glassSheet.position.set(screenX, 0, L.tabCenterZOff + L.tabD * 0.5 + 0.017 * S);
    displayOff.add(glassSheet);

    const statusLedBar = makeMesh(
        'tablet_status_led',
        makeRoundedBox(0.085 * S, 0.008 * S, 0.006 * S, 0.003 * S, 1, 2.6),
        matGlow, false
    );
    statusLedBar.position.set(screenX, L.tabH * 0.5 - 0.024 * S, L.tabCenterZOff + L.tabD * 0.5 + 0.010 * S);
    displayOff.add(statusLedBar);

    const expressX = -L.tabW * 0.5 + L.expressZoneW * 0.56;
    const bezelFrontZ = L.tabCenterZOff + L.tabD * 0.5 + 0.008 * S;

    const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', displayOff, [expressX, 0.03 * S, bezelFrontZ + 0.006 * S], {
        role: 'rotary_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const dialWheelGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rDial, -0.008 * S], [L.rDial * 1.04, 0],
        [L.rDial, 0.010 * S], [L.rDial * 0.72, 0.013 * S], [0, 0.013 * S]
    ], 18);
    const dialWheel = markNamedPart(makeMesh('tablet_express_dial', dialWheelGeo, matDial));
    dialWheel.rotation.x = Math.PI * 0.5;
    const dialCenterBtn = makeMesh('tablet_dial_center_btn', new THREE.CylinderGeometry(L.rDial * 0.42, L.rDial * 0.46, 0.016 * S, 12), matBezel);
    dialCenterBtn.rotation.x = Math.PI * 0.5;
    dialCenterBtn.position.set(0, 0, 0.008 * S);
    const dialGlowRing = makeMesh('tablet_dial_led_ring', new THREE.TorusGeometry(L.rDial * 0.56, 0.0035 * S, 6, 18), matGlow, false);
    dialGlowRing.position.set(0, 0, 0.013 * S);
    dialPivot.add(dialWheel, dialCenterBtn, dialGlowRing);
    dialWheelGeo.dispose();

    const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.014 * S, 0.006 * S, 2, 2.5));
    const keyYs = [0.195 * S, 0.152 * S, 0.109 * S, -0.058 * S, -0.101 * S, -0.144 * S];
    for (let i = 0; i < keyYs.length; i++) {
        const keyMesh = makeMesh(`tablet_express_key_${i}`, keyGeo, matRubber);
        keyMesh.position.set(expressX, keyYs[i], bezelFrontZ + 0.004 * S);
        displayOff.add(keyMesh);
    }
    keyGeo.dispose();

    const vesaPlate = markNamedPart(makeMesh(
        'tablet_rear_vesa_bay',
        makeRecessedPanel(0.24 * S, 0.22 * S, 0.024 * S, 0.020 * S, 0.014 * S, 0.005 * S),
        matBezel
    ));
    vesaPlate.rotation.y = Math.PI;
    vesaPlate.position.set(0, 0, L.tabCenterZOff - L.tabD * 0.5 - 0.006 * S);
    displayOff.add(vesaPlate);

    const screwGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`tablet_vesa_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matTrim);
            screw.rotation.x = Math.PI * 0.5;
            screw.position.set(sx * 0.095 * S, sy * 0.085 * S, L.tabCenterZOff - L.tabD * 0.5 - 0.015 * S);
            displayOff.add(screw);
        }
    }
    screwGeo.dispose();

    const rearVentBay = makeMesh(
        'tablet_rear_vent_bay',
        makeRecessedPanel(L.tabW * 0.56, 0.075 * S, 0.018 * S, 0.012 * S, 0.011 * S, 0.004 * S),
        matRubber
    );
    rearVentBay.rotation.y = Math.PI;
    rearVentBay.position.set(0, L.tabH * 0.30, L.tabCenterZOff - L.tabD * 0.5 - 0.004 * S);
    displayOff.add(rearVentBay);

    const ventSlatGeo = makeRoundedBox(L.tabW * 0.50, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`tablet_rear_vent_slat_${i}`, ventSlatGeo, matTrim);
        slat.position.set(0, L.tabH * 0.30 + (i - 1) * 0.017 * S, L.tabCenterZOff - L.tabD * 0.5 - 0.009 * S);
        displayOff.add(slat);
    }
    ventSlatGeo.dispose();

    const sideIoBay = makeMesh(
        'tablet_side_io_bay',
        makeRecessedPanel(0.018 * S, 0.13 * S, 0.026 * S, 0.005 * S, 0.010 * S, 0.003 * S, { upAxis: '+x' }),
        matRubber
    );
    sideIoBay.position.set(L.tabW * 0.5 + 0.003 * S, -0.08 * S, L.tabCenterZOff);
    displayOff.add(sideIoBay);

    const stylusGroup = makeGroup('tablet_stylus_assembly');
    const stylusBodyGeo = makeLatheProfile([
        [0, 0],
        [0.0022 * S, 0.018 * S],
        [L.rStylus * 0.92, 0.055 * S],
        [L.rStylus * 1.15, 0.12 * S],
        [L.rStylus * 1.05, 0.24 * S],
        [L.rStylus * 0.88, L.stylusLen - 0.022 * S],
        [L.rStylus * 0.72, L.stylusLen],
        [0, L.stylusLen]
    ], 12);
    const stylusBody = markNamedPart(makeMesh('tablet_stylus_body', stylusBodyGeo, matBezel));
    const stylusGripGeo = makeLatheProfile([
        [L.rStylus * 0.98, 0.062 * S],
        [L.rStylus * 1.24, 0.115 * S],
        [L.rStylus * 1.18, 0.175 * S],
        [L.rStylus * 1.06, 0.182 * S]
    ], 12);
    const stylusGrip = makeMesh('tablet_stylus_grip', stylusGripGeo, matRubber);
    const stylusRing = makeMesh('tablet_stylus_accent_ring', new THREE.TorusGeometry(L.rStylus * 1.08, 0.003 * S, 6, 14), matDial);
    stylusRing.rotation.x = Math.PI * 0.5;
    stylusRing.position.set(0, 0.184 * S, 0);
    const stylusRocker = makeMesh('tablet_stylus_rocker_btn', makeRoundedBox(0.007 * S, 0.048 * S, 0.008 * S, 0.003 * S, 1, 2.5), matTrim);
    stylusRocker.position.set(0, 0.125 * S, L.rStylus * 1.18);
    const stylusTail = makeMesh('tablet_stylus_eraser', new THREE.SphereGeometry(L.rStylus * 0.74, 10, 8), matTrim);
    stylusTail.position.set(0, L.stylusLen - 0.003 * S, 0);
    stylusGroup.add(stylusBody, stylusGrip, stylusRing, stylusRocker, stylusTail);
    stylusBodyGeo.dispose();
    stylusGripGeo.dispose();

    let stylusDockNode = displayOff;
    let stylusDockPos = [0, L.tabH * 0.5 + 0.018 * S, L.tabCenterZOff];

    if (hasPenStand) {
        const dockWingX = L.baseW * 0.5 + 0.065 * S;
        const dockWingZ = L.baseCenterZ + 0.10 * S;
        const dockWing = markNamedPart(makeMesh(
            'tablet_pen_dock_wing',
            makeRoundedBox(0.18 * S, L.baseH * 0.78, 0.18 * S, 0.014 * S, 2, 2.5),
            matChassis
        ));
        dockWing.position.set(dockWingX, L.footH + L.baseH * 0.39, dockWingZ);
        const dockWingFoot = makeMesh('tablet_pen_dock_foot', makeRoundedBox(0.13 * S, L.footH + 0.008 * S, 0.13 * S, 0.008 * S, 2, 2.4), matRubber);
        dockWingFoot.position.set(dockWingX, (L.footH + 0.008 * S) * 0.5, dockWingZ);
        animGroup.add(dockWing, dockWingFoot);

        const standBaseY = L.footH + L.baseH * 0.74;
        const standGeo = makeLatheProfile([
            [0, 0],
            [0.056 * S, 0],
            [0.058 * S, 0.016 * S],
            [0.044 * S, 0.062 * S],
            [0.032 * S, 0.088 * S],
            [0.022 * S, 0.088 * S],
            [0.018 * S, 0.024 * S],
            [0, 0.024 * S]
        ], 16);
        const penStand = markNamedPart(makeMesh('tablet_pen_stand_cup', standGeo, matTrim));
        penStand.position.set(dockWingX + 0.01 * S, standBaseY, dockWingZ);
        const standRing = makeMesh('tablet_pen_stand_collar', new THREE.TorusGeometry(0.046 * S, 0.004 * S, 6, 16), matDial);
        standRing.rotation.x = Math.PI * 0.5;
        standRing.position.set(dockWingX + 0.01 * S, standBaseY + 0.056 * S, dockWingZ);
        animGroup.add(penStand, standRing);
        standGeo.dispose();

        stylusGroup.position.set(dockWingX + 0.01 * S, standBaseY + 0.022 * S, dockWingZ);
        stylusGroup.rotation.set(0.16, 0.25, -0.18);
        animGroup.add(stylusGroup);
        stylusDockNode = animGroup;
        stylusDockPos = [dockWingX + 0.01 * S, standBaseY + 0.088 * S, dockWingZ];
    } else {
        const magRail = markNamedPart(makeMesh(
            'tablet_mag_dock_rail',
            makeRoundedBox(L.stylusLen * 0.78, 0.018 * S, 0.024 * S, 0.006 * S, 2, 2.5),
            matTrim
        ));
        magRail.position.set(0, L.tabH * 0.5 + 0.006 * S, L.tabCenterZOff);
        displayOff.add(magRail);

        stylusGroup.position.set(-L.stylusLen * 0.5, L.tabH * 0.5 + 0.022 * S, L.tabCenterZOff);
        stylusGroup.rotation.set(0, 0, -Math.PI * 0.5);
        displayOff.add(stylusGroup);
    }

    const labelY = L.hingeY + L.tabH * 0.52 * Math.cos(L.backTiltRad) + 0.16 * S;
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('stylus_dock', stylusDockNode, stylusDockPos, [0, 0, 0], { accepts: ['tool', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_tablet_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}