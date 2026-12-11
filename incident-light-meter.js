// Asset: incident_light_meter | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Hero handheld incident & 1-degree spot exposure meter with 270-deg swivel Lumisphere turret,
// backlit LCD telemetry bay, tactile control cluster, rear EV reference chart, and optional studio dock.

export const meta = {
    id: 'incident_light_meter',
    name: 'Pro Incident Light Meter',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_instrument', 'light_metering'],
    sceneTags: ['photography', 'cinema', 'light_meter', 'incident', 'studio', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_graphite', options: ['studio_graphite', 'cinema_silver', 'field_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.03 },
        hasSpotFinder: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Studio Graphite Pro',
            values: { colorway: 'studio_graphite', accentColor: '', bodyThickness: 0.24, hasSpotFinder: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Incident Meter',
            values: { colorway: 'cinema_silver', accentColor: '', bodyThickness: 0.18, hasSpotFinder: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Field Cine Master',
            values: { colorway: 'field_olive', accentColor: '', bodyThickness: 0.30, hasSpotFinder: true, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Set Backlit',
            values: { colorway: 'studio_graphite', accentColor: '#00E5FF', bodyThickness: 0.24, hasSpotFinder: true, hasPedestal: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Classic Silver Dock',
            values: { colorway: 'cinema_silver', accentColor: '#FF9E2C', bodyThickness: 0.21, hasSpotFinder: false, hasPedestal: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cinema_matte_box', 'color_checker_passport', 'studio_strobe_monolight', 'director_viewfinder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_graphite', 'cinema_silver', 'field_olive'], 'studio_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyThickness = clamp(options.bodyThickness, 0.18, 0.30, 0.24);
    const hasSpotFinder = options.hasSpotFinder !== undefined ? Boolean(options.hasSpotFinder) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, hasSpotFinder, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        studio_graphite: { body: '#3A414A', grip: '#22262D', metal: '#B8C4D0', button: '#E85D2A', plinth: '#252A34', glow: '#00E5FF', lcdBg: '#A8B89A', lcdNight: '#123846' },
        cinema_silver: { body: '#CFD6DE', grip: '#2B3038', metal: '#D4A24C', button: '#C93B4B', plinth: '#2B2420', glow: '#FF9E2C', lcdBg: '#B4C2A8', lcdNight: '#3A2814' },
        field_olive: { body: '#4A5944', grip: '#242922', metal: '#9AA4AE', button: '#E59A2B', plinth: '#232824', glow: '#56E37E', lcdBg: '#A9B99B', lcdNight: '#143822' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_graphite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.14 * S : 0;
    const bodyW = 0.50 * S;
    const bodyH = 0.78 * S;
    const bodyD = bodyThickness * S;
    const bodyBotY = hasPedestal ? plinthH - 0.014 * S : 0.022 * S;
    const bodyCenterY = bodyBotY + bodyH * 0.5;
    const bodyTopY = bodyBotY + bodyH;
    const neckH = 0.065 * S;
    const turretH = 0.25 * S;
    const turretW = 0.30 * S;
    const turretD = 0.21 * S;
    const turretBaseY = bodyTopY + neckH - 0.012 * S;
    const totalTopY = turretBaseY + turretH;

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH,
        plinthD: 0.56 * S,
        bodyW,
        bodyH,
        bodyD,
        bodyBotY,
        bodyCenterY,
        bodyTopY,
        neckH,
        rNeck: 0.115 * S,
        turretBaseY,
        turretW,
        turretH,
        turretD,
        rDome: 0.112 * S,
        rDial: 0.072 * S,
        rLens: 0.088 * S,
        totalTopY
    });

    const matBody = makeMat('mat_meter_body', 'primary_surface', {
        color: pal.body, roughness: 0.38, metalness: 0.14, hdrClearcoat: 0.45, microKind: 'panel_lines'
    });
    const matGrip = makeMat('mat_meter_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matPlinth = makeMat('mat_meter_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_meter_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccentBtn = makeMat('mat_meter_accent_btn', 'metal_hardware', {
        color: pal.button, roughness: 0.30, metalness: 0.42, hdrMetalness: 0.72
    });
    const matDome = makeMat('mat_meter_lumisphere', 'primary_surface', {
        color: '#F4F6F8', roughness: 0.34, metalness: 0.02, hdrClearcoat: 0.35
    });
    const matGlass = makeMat('mat_meter_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_meter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matLcd = makeCanvasDecal('mat_meter_lcd_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = nightMode ? pal.lcdNight : pal.lcdBg;
        ctx2d.fillRect(0, 0, w, h);
        const ink = nightMode ? '#D8F8FF' : '#16201A';
        const sub = nightMode ? glowHex : '#2E3D32';
        ctx2d.strokeStyle = ink;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);

        ctx2d.fillStyle = sub;
        ctx2d.fillRect(24, 24, w - 48, 52);
        ctx2d.fillStyle = nightMode ? '#09151C' : '#E8F0E0';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('INCIDENT · T-PRI', 38, 60, w - 160);
        ctx2d.fillText('BAT 98%', w - 145, 60, 120);

        ctx2d.fillStyle = ink;
        ctx2d.font = 'bold 124px monospace';
        ctx2d.fillText('f/5.6', 34, 212, w - 68);
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('.4', w - 102, 212, 70);

        ctx2d.strokeStyle = ink;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(28, 248);
        ctx2d.lineTo(w - 28, 248);
        ctx2d.stroke();

        ctx2d.font = 'bold 44px monospace';
        ctx2d.fillText('T 1/125', 34, 306, 210);
        ctx2d.fillText('ISO 400', 268, 306, 210);

        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('EV 12.0', 34, 362, 180);
        ctx2d.fillText('24 FPS', 268, 362, 180);

        const barY = 414;
        for (let i = 0; i < 15; i++) {
            const bx = 36 + i * 29;
            const bh = i % 3 === 0 ? 44 : 26;
            ctx2d.fillStyle = i <= 9 ? (nightMode ? glowHex : '#16201A') : 'rgba(22,32,26,0.28)';
            ctx2d.fillRect(bx, barY + (44 - bh), 18, bh);
        }
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.28, metalness: 0.04,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matRearChart = makeCanvasDecal('mat_meter_rear_chart', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9BA6B2';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('EV / LUX REFERENCE · CINE', 28, 56, w - 56);
        ctx2d.strokeStyle = '#4B5563';
        ctx2d.lineWidth = 3;
        const rows = [
            ['EV 8', '640 LX', 'f/2.0', '1/60'],
            ['EV 10', '2.5K LX', 'f/4.0', '1/60'],
            ['EV 12', '10K LX', 'f/5.6', '1/125'],
            ['EV 14', '40K LX', 'f/11', '1/125']
        ];
        rows.forEach((r, idx) => {
            const ry = 104 + idx * 46;
            ctx2d.beginPath();
            ctx2d.moveTo(22, ry - 30);
            ctx2d.lineTo(w - 22, ry - 30);
            ctx2d.stroke();
            ctx2d.fillStyle = idx === 2 ? '#FF9E2C' : '#CBD5E1';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText(r[0], 28, ry, 100);
            ctx2d.fillText(r[1], 140, ry, 130);
            ctx2d.fillText(r[2], 290, ry, 100);
            ctx2d.fillText(r[3], 396, ry, 96);
        });
    }, { width: 512, height: 288, transparent: false, roughness: 0.42, metalness: 0.12 });

    const matTopDial = makeCanvasDecal('mat_meter_top_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1B2028';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4DCE6';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 24; i++) {
            const ang = (i / 24) * Math.PI * 2;
            const rIn = i % 3 === 0 ? w * 0.30 : w * 0.35;
            const rOut = w * 0.42;
            ctx2d.strokeStyle = i === 0 ? '#FF9E2C' : '#CBD5E1';
            ctx2d.lineWidth = i % 3 === 0 ? 7 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
            ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('270°', cx, cy + 12, w * 0.45);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_meter_body) matByName.mat_meter_body.color.set(p.body);
        if (matByName.mat_meter_grip) matByName.mat_meter_grip.color.set(p.grip);
        if (matByName.mat_meter_plinth) matByName.mat_meter_plinth.color.set(p.plinth);
        if (matByName.mat_meter_metal) matByName.mat_meter_metal.color.set(p.metal);
        if (matByName.mat_meter_accent_btn) matByName.mat_meter_accent_btn.color.set(p.button);
        if (matByName.mat_meter_glow) {
            matByName.mat_meter_glow.color.set(g);
            setDayEmissive(matByName.mat_meter_glow, g, 0.35);
            setNightEmissive(matByName.mat_meter_glow, g, 1.50);
        }
        if (matByName.mat_meter_lcd_decal) {
            setDayEmissive(matByName.mat_meter_lcd_decal, '#000000', 0.0);
            setNightEmissive(matByName.mat_meter_lcd_decal, g, 0.85);
        }
        if (matByName.mat_meter_plaque_decal) {
            setDayEmissive(matByName.mat_meter_plaque_decal, g, 0.22);
            setNightEmissive(matByName.mat_meter_plaque_decal, g, 1.15);
        }
    });

    let plinthMesh = null;
    if (hasPedestal) {
        plinthMesh = markNamedPart(makeMesh('meter_dock_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.55), matPlinth));
        plinthMesh.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthMesh);

        const dockCradle = makeMesh('meter_dock_cradle', makeRecessedPanel(L.bodyW + 0.06 * S, 0.048 * S, L.bodyD + 0.06 * S, 0.024 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' }), matMetal);
        dockCradle.position.set(0, L.plinthH + 0.010 * S, 0);
        animGroup.add(dockCradle);

        const dockFootGeo = makeRoundedBox(0.10 * S, 0.024 * S, 0.10 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`meter_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, dockFootGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.012 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        dockFootGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('meter_plaque_bezel', makeRoundedBox(0.34 * S, 0.088 * S, 0.040 * S, 0.011 * S, 2, 2.55), matMetal));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_meter_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 44px monospace';
            ctx2d.fillText('L-758 INCIDENT', 32, 74, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('DIGITAL FLASH · CINE', 32, 122, w - 64);
        }, {
            width: 512, height: 152, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('meter_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    const bodyMesh = markNamedPart(makeMesh('meter_body_shell', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.062 * S, 3, 2.55), matBody));
    bodyMesh.position.set(0, L.bodyCenterY, 0);
    animGroup.add(bodyMesh);

    const basePadGeo = makeRoundedBox(0.085 * S, 0.026 * S, 0.070 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`meter_base_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, basePadGeo, matGrip);
            pad.position.set(sx * (L.bodyW * 0.30), L.bodyBotY - 0.005 * S, sz * (L.bodyD * 0.24));
            animGroup.add(pad);
        }
    }
    basePadGeo.dispose();

    const gripH = L.bodyH * 0.68;
    const gripY = L.bodyBotY + L.bodyH * 0.42;
    const gripRibGeo = makeRoundedBox(0.022 * S, 0.022 * S, L.bodyD * 0.54, 0.006 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const grip = markNamedPart(makeMesh(`meter_grip_${tag}`, makeRoundedBox(0.052 * S, gripH, L.bodyD * 0.78, 0.022 * S, 2, 2.45), matGrip));
        grip.position.set(sx * (L.bodyW * 0.5 - 0.006 * S), gripY, 0);
        animGroup.add(grip);
        for (let i = 0; i < 3; i++) {
            const rib = makeMesh(`meter_grip_rib_${tag}_${i}`, gripRibGeo, matBody);
            rib.position.set(sx * (L.bodyW * 0.5 + 0.015 * S), gripY - 0.10 * S + i * 0.09 * S, 0);
            animGroup.add(rib);
        }
    }
    gripRibGeo.dispose();

    const lcdW = L.bodyW * 0.72;
    const lcdH = L.bodyH * 0.41;
    const lcdY = L.bodyBotY + L.bodyH * 0.69;
    const frontFaceZ = L.bodyD * 0.5;

    const lcdBezel = markNamedPart(makeMesh('meter_lcd_bezel', makeRecessedPanel(lcdW + 0.044 * S, lcdH + 0.044 * S, 0.036 * S, 0.022 * S, 0.018 * S, 0.007 * S), matGrip));
    lcdBezel.position.set(0, lcdY, frontFaceZ + 0.004 * S);
    animGroup.add(lcdBezel);

    const lcdBacking = makeMesh('meter_lcd_backing', makeRoundedBox(lcdW - 0.008 * S, lcdH - 0.008 * S, 0.014 * S, 0.004 * S, 2, 2.4), matGrip);
    lcdBacking.position.set(0, lcdY, frontFaceZ + 0.002 * S);
    animGroup.add(lcdBacking);

    mountSurfaceDecal('meter_lcd_face', lcdBacking, matLcd, [lcdW - 0.018 * S, lcdH - 0.018 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const lcdGlass = makeMesh('meter_lcd_glass', makeRoundedBox(lcdW - 0.006 * S, lcdH - 0.006 * S, 0.008 * S, 0.003 * S, 2, 2.4), matGlass, false);
    lcdGlass.position.set(0, lcdY, frontFaceZ + 0.020 * S);
    animGroup.add(lcdGlass);

    const btnRowY = L.bodyBotY + L.bodyH * 0.34;
    const btnLatheGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.034 * S, 0.020 * S], [0.026 * S, 0.030 * S], [0, 0.030 * S]
    ], 16);
    const btnSpecs = [
        { name: 'meter_btn_mode', x: -0.115 * S, mat: matMetal },
        { name: 'meter_btn_iso', x: 0, mat: matGrip },
        { name: 'meter_btn_ave', x: 0.115 * S, mat: matMetal }
    ];
    for (const bs of btnSpecs) {
        const b = makeMesh(bs.name, btnLatheGeo, bs.mat);
        b.rotation.x = Math.PI * 0.5;
        b.position.set(bs.x, btnRowY, frontFaceZ - 0.008 * S);
        animGroup.add(b);
    }
    btnLatheGeo.dispose();

    const rockerGeo = makeRoundedBox(0.11 * S, 0.052 * S, 0.032 * S, 0.012 * S, 2, 2.45);
    const rockerL = makeMesh('meter_rocker_minus', rockerGeo, matGrip);
    rockerL.position.set(-0.078 * S, L.bodyBotY + L.bodyH * 0.19, frontFaceZ + 0.004 * S);
    const rockerR = makeMesh('meter_rocker_plus', rockerGeo, matGrip);
    rockerR.position.set(0.078 * S, L.bodyBotY + L.bodyH * 0.19, frontFaceZ + 0.004 * S);
    animGroup.add(rockerL, rockerR);
    rockerGeo.dispose();

    const ledBezel = makeMesh('meter_status_led_bezel', makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S], [0.018 * S, 0.020 * S], [0, 0.020 * S]
    ], 14), matMetal);
    ledBezel.rotation.x = Math.PI * 0.5;
    ledBezel.position.set(0, L.bodyBotY + L.bodyH * 0.095, frontFaceZ - 0.004 * S);
    const ledCore = makeMesh('meter_status_led_core', new THREE.SphereGeometry(0.015 * S, 12, 8), matGlow, false);
    ledCore.position.set(0, L.bodyBotY + L.bodyH * 0.095, frontFaceZ + 0.014 * S);
    animGroup.add(ledBezel, ledCore);

    const measureY = L.bodyBotY + L.bodyH * 0.72;
    const measureCollar = makeMesh('meter_measure_collar', makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.052 * S, 0.028 * S], [0.044 * S, 0.032 * S], [0, 0.032 * S]
    ], 18), matMetal);
    measureCollar.rotation.z = -Math.PI * 0.5;
    measureCollar.position.set(L.bodyW * 0.5 - 0.012 * S, measureY, 0);
    const measureBtn = markNamedPart(makeMesh('meter_measure_btn', makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.040 * S, 0.034 * S], [0.032 * S, 0.048 * S], [0, 0.048 * S]
    ], 18), matAccentBtn));
    measureBtn.rotation.z = -Math.PI * 0.5;
    measureBtn.position.set(L.bodyW * 0.5 + 0.008 * S, measureY, 0);
    animGroup.add(measureCollar, measureBtn);

    const jogPivot = markNamedPart(mountPivotAtLocal('jog_wheel_pivot', animGroup, [L.bodyW * 0.5 + 0.004 * S, L.bodyBotY + L.bodyH * 0.44, 0], {
        role: 'dial_spin', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const cogPts = makeCogPoints(16, L.rDial, L.rDial * 0.86, 0.52);
    const jogMesh = makeMesh('meter_jog_dial', makeBeveledExtrude(cogPts, 0.046 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 }), matMetal);
    const jogCap = makeMesh('meter_jog_cap', makeLatheProfile([
        [0, 0], [L.rDial * 0.55, 0], [L.rDial * 0.52, 0.016 * S], [0, 0.016 * S]
    ], 16), matGrip);
    jogCap.rotation.z = -Math.PI * 0.5;
    jogCap.position.set(0.020 * S, 0, 0);
    jogPivot.add(jogMesh, jogCap);

    const syncRing = makeMesh('meter_sync_port_ring', makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.030 * S, 0.024 * S], [0.020 * S, 0.026 * S], [0, 0.026 * S]
    ], 16), matMetal);
    syncRing.rotation.z = Math.PI * 0.5;
    syncRing.position.set(-L.bodyW * 0.5 + 0.010 * S, L.bodyBotY + L.bodyH * 0.46, 0);
    const syncPin = makeMesh('meter_sync_port_pin', makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.028 * S], [0, 0.028 * S]
    ], 10), matAccentBtn);
    syncPin.rotation.z = Math.PI * 0.5;
    syncPin.position.set(-L.bodyW * 0.5 + 0.006 * S, L.bodyBotY + L.bodyH * 0.46, 0);
    const usbFlap = makeMesh('meter_usb_port_flap', makeRoundedBox(0.026 * S, 0.095 * S, 0.056 * S, 0.008 * S, 2, 2.4), matGrip);
    usbFlap.position.set(-L.bodyW * 0.5 - 0.004 * S, L.bodyBotY + L.bodyH * 0.28, 0);
    const lanyardLug = makeMesh('meter_lanyard_lug', makeRoundedBox(0.044 * S, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.4), matMetal);
    lanyardLug.position.set(-L.bodyW * 0.5 - 0.006 * S, L.bodyBotY + 0.08 * S, 0);
    const lanyardRing = makeMesh('meter_lanyard_ring', new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 16), matMetal);
    lanyardRing.rotation.y = Math.PI * 0.5;
    lanyardRing.position.set(-L.bodyW * 0.5 - 0.034 * S, L.bodyBotY + 0.08 * S, 0);
    animGroup.add(syncRing, syncPin, usbFlap, lanyardLug, lanyardRing);

    const rearBatteryDoor = markNamedPart(makeMesh('meter_rear_battery_door', makeRecessedPanel(L.bodyW * 0.64, L.bodyH * 0.34, 0.028 * S, 0.022 * S, 0.012 * S, 0.006 * S), matGrip));
    rearBatteryDoor.rotation.y = Math.PI;
    rearBatteryDoor.position.set(0, L.bodyBotY + L.bodyH * 0.25, -frontFaceZ - 0.004 * S);
    const rearLatch = makeMesh('meter_rear_battery_latch', makeRoundedBox(0.095 * S, 0.026 * S, 0.020 * S, 0.006 * S, 2, 2.4), matMetal);
    rearLatch.position.set(0, L.bodyBotY + L.bodyH * 0.38, -frontFaceZ - 0.014 * S);
    const tripodBushing = makeMesh('meter_rear_tripod_bushing', makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.016 * S], [0, 0.016 * S]
    ], 14), matMetal);
    tripodBushing.rotation.x = -Math.PI * 0.5;
    tripodBushing.position.set(0, L.bodyBotY + 0.068 * S, -frontFaceZ + 0.004 * S);
    animGroup.add(rearBatteryDoor, rearLatch, tripodBushing);

    mountSurfaceDecal('meter_rear_chart_face', bodyMesh, matRearChart, [L.bodyW * 0.66, L.bodyH * 0.28], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.16 * S], parent: animGroup
    });

    const screwGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0, 0.012 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const sc = makeMesh(`meter_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
            sc.rotation.x = -Math.PI * 0.5;
            sc.position.set(sx * (L.bodyW * 0.39), L.bodyCenterY + sy * (L.bodyH * 0.41), -frontFaceZ + 0.004 * S);
            animGroup.add(sc);
        }
    }
    screwGeo.dispose();

    const neckCollar = makeMesh('meter_neck_collar', makeLatheProfile([
        [0, 0], [L.rNeck * 1.16, 0], [L.rNeck * 1.12, L.neckH * 0.55], [L.rNeck * 0.94, L.neckH], [0, L.neckH]
    ], 20), matMetal);
    neckCollar.position.set(0, L.bodyTopY - 0.014 * S, 0);
    const neckRing = makeMesh('meter_neck_index_ring', makeLatheProfile([
        [0, 0], [L.rNeck * 1.22, 0], [L.rNeck * 1.22, 0.022 * S], [L.rNeck * 1.12, 0.028 * S], [0, 0.028 * S]
    ], 20), matGrip);
    neckRing.position.set(0, L.bodyTopY + 0.008 * S, 0);
    animGroup.add(neckCollar, neckRing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.turretBaseY, 0], {
        role: 'energy_core', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-135, 135] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const turretHead = markNamedPart(makeMesh('meter_turret_head', makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.055 * S, 3, 2.55), matBody));
    turretHead.position.set(0, L.turretH * 0.5, 0);
    corePivot.add(turretHead);

    const turretTopCap = makeMesh('meter_turret_top_cap', makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.092 * S, 0.018 * S], [0.084 * S, 0.024 * S], [0, 0.024 * S]
    ], 20), matMetal);
    turretTopCap.position.set(0, L.turretH - 0.008 * S, 0);
    corePivot.add(turretTopCap);

    mountSurfaceDecal('meter_turret_dial_face', turretTopCap, matTopDial, [0.15 * S, 0.15 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: corePivot
    });

    const domeCollar = makeMesh('meter_dome_collar', makeLatheProfile([
        [0, 0], [L.rDome * 1.18, 0], [L.rDome * 1.16, 0.032 * S], [L.rDome * 1.04, 0.044 * S], [0, 0.044 * S]
    ], 22), matMetal);
    domeCollar.rotation.x = Math.PI * 0.5;
    domeCollar.position.set(0, L.turretH * 0.52, L.turretD * 0.5 - 0.016 * S);

    const domeGlowRing = makeMesh('meter_dome_glow_ring', new THREE.TorusGeometry(L.rDome * 1.06, 0.009 * S, 8, 24), matGlow, false);
    domeGlowRing.position.set(0, L.turretH * 0.52, L.turretD * 0.5 + 0.020 * S);

    const lumisphere = markNamedPart(makeMesh('meter_lumisphere_dome', new THREE.SphereGeometry(L.rDome, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), matDome));
    lumisphere.rotation.x = Math.PI * 0.5;
    lumisphere.position.set(0, L.turretH * 0.52, L.turretD * 0.5 + 0.014 * S);

    const retractSlider = makeMesh('meter_turret_retract_slider', makeRoundedBox(0.085 * S, 0.042 * S, 0.030 * S, 0.009 * S, 2, 2.4), matGrip);
    retractSlider.position.set(0, L.turretH * 0.50, -L.turretD * 0.5 - 0.004 * S);

    corePivot.add(domeCollar, domeGlowRing, lumisphere, retractSlider);

    if (hasSpotFinder) {
        const spotX = -L.bodyW * 0.5 - L.rLens * 0.78;
        const spotY = L.bodyBotY + L.bodyH * 0.72;
        const spotBridge = makeMesh('meter_spot_bridge', makeRoundedBox(0.11 * S, 0.13 * S, L.bodyD * 0.62, 0.022 * S, 2, 2.45), matBody);
        spotBridge.position.set(-L.bodyW * 0.5 - 0.025 * S, spotY, 0);

        const barrelLen = L.bodyD + 0.16 * S;
        const spotBarrel = markNamedPart(makeMesh('meter_spot_barrel', makeLatheProfile([
            [0, -barrelLen * 0.5], [L.rLens * 0.88, -barrelLen * 0.5],
            [L.rLens * 0.94, -barrelLen * 0.35], [L.rLens * 0.96, barrelLen * 0.25],
            [L.rLens * 1.06, barrelLen * 0.40], [L.rLens * 1.02, barrelLen * 0.5], [0, barrelLen * 0.5]
        ], 20), matBody));
        spotBarrel.rotation.x = Math.PI * 0.5;
        spotBarrel.position.set(spotX, spotY, 0.015 * S);

        const spotFocusRing = makeMesh('meter_spot_focus_ring', makeLatheProfile([
            [0, 0], [L.rLens * 1.05, 0], [L.rLens * 1.05, 0.065 * S], [0, 0.065 * S]
        ], 20), matGrip);
        spotFocusRing.rotation.x = Math.PI * 0.5;
        spotFocusRing.position.set(spotX, spotY, -0.020 * S);

        const spotHoodRing = makeMesh('meter_spot_hood_ring', new THREE.TorusGeometry(L.rLens * 0.96, 0.014 * S, 8, 22), matMetal);
        spotHoodRing.position.set(spotX, spotY, barrelLen * 0.5 + 0.012 * S);

        const spotLensGlass = makeMesh('meter_spot_objective_lens', new THREE.SphereGeometry(L.rLens * 0.82, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.38), matGlass, false);
        spotLensGlass.rotation.x = Math.PI * 0.5;
        spotLensGlass.position.set(spotX, spotY, barrelLen * 0.5 - 0.025 * S);

        const spotEyecup = makeMesh('meter_spot_eyecup', makeLatheProfile([
            [0, 0], [L.rLens * 0.74, 0], [L.rLens * 0.90, 0.048 * S], [L.rLens * 0.78, 0.056 * S], [0, 0.056 * S]
        ], 18), matGrip);
        spotEyecup.rotation.x = -Math.PI * 0.5;
        spotEyecup.position.set(spotX, spotY, -barrelLen * 0.5 + 0.022 * S);

        animGroup.add(spotBridge, spotBarrel, spotFocusRing, spotHoodRing, spotLensGlass, spotEyecup);
    }

    addSocket('label_anchor', animGroup, [0, L.totalTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(bodyMesh, { name: 'col_meter_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(turretHead, { name: 'col_meter_turret', type: 'capsule', parentNode: corePivot, layer: 'prop' });
    if (plinthMesh) {
        addAutoCollider(plinthMesh, { name: 'col_meter_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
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