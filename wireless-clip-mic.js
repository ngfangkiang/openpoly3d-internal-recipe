// Asset: wireless_clip_mic | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Wireless studio clip-on lavalier transmitter with articulated alligator clip, OLED VU telemetry, detachable furry windscreen & charging dock plinth.
// Rig: handheld_showcase (core_pivot + clip_jaw_pivot) | Alignment: auto-bottom

export const meta = {
    id: 'wireless_clip_mic',
    name: 'Wireless Clip Mic',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'clip_mic', 'audio_capture'],
    sceneTags: ['ecommerce', 'product', 'microphone', 'clip_mic', 'lavalier', 'creator', 'audio', 'tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_pro', options: ['obsidian_pro', 'pearl_creator', 'titanium_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyDepth: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.26, step: 0.02 },
        hasWindscreen: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Pro Creator', values: { colorway: 'obsidian_pro', accentColor: '', bodyDepth: 0.20, hasWindscreen: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Transmitter', values: { colorway: 'pearl_creator', accentColor: '', bodyDepth: 0.16, hasWindscreen: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Titanium Studio Edition', values: { colorway: 'titanium_studio', accentColor: '', bodyDepth: 0.26, hasWindscreen: true, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Live Recording', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bodyDepth: 0.22, hasWindscreen: true, hasPedestal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Pearl Dock Bare Grille', values: { colorway: 'pearl_creator', accentColor: '#FF9E2C', bodyDepth: 0.18, hasWindscreen: false, hasPedestal: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wireless_mic_charging_case', 'studio_condenser_mic', 'creator_ring_light', 'over_ear_monitor_headphones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_pro', 'pearl_creator', 'titanium_studio'], 'obsidian_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyDepth = clamp(options.bodyDepth, 0.16, 0.26, 0.20);
    const hasWindscreen = options.hasWindscreen !== undefined ? Boolean(options.hasWindscreen) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyDepth, hasWindscreen, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        obsidian_pro: {
            body: '#262B34',
            metal: '#525964',
            brass: '#D4A24C',
            plinth: '#1E222A',
            windscreen: '#3A414A',
            glass: '#141923',
            glow: '#00E5FF'
        },
        pearl_creator: {
            body: '#E8EEF5',
            metal: '#9FB2C8',
            brass: '#D4A24C',
            plinth: '#2A303A',
            windscreen: '#D6CFC4',
            glass: '#18202B',
            glow: '#00E5FF'
        },
        titanium_studio: {
            body: '#6A7380',
            metal: '#3A414A',
            brass: '#D4A24C',
            plinth: '#22262E',
            windscreen: '#2E333B',
            glass: '#12171F',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_pro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.15 * S,
        plinthD: 0.62 * S,
        cradleH: 0.085 * S,
        bodyW: 0.56 * S,
        bodyH: 0.62 * S,
        bodyD: bodyDepth * S,
        bodyBaseY: (hasPedestal ? 0.15 + 0.065 : 0.022) * S,
        rCapsule: 0.115 * S,
        capsuleCollarH: 0.055 * S,
        capsuleDomeH: 0.11 * S,
        rWindscreen: 0.185 * S,
        rJack: 0.036 * S,
        rPin: 0.016 * S,
        clipW: 0.24 * S,
        clipLen: 0.44 * S,
        hasWindscreen,
        hasPedestal
    });

    const bodyCenterY = L.bodyBaseY + L.bodyH * 0.5;
    const bodyTopY = L.bodyBaseY + L.bodyH;
    const bodyFrontZ = L.bodyD * 0.5;
    const bodyBackZ = -L.bodyD * 0.5;
    const smoothVal = Math.max(2.45, roleProfile.smoothness || 2.6);

    const matBody = makeMat('mat_mic_body', 'primary_surface', {
        color: pal.body,
        roughness: colorway === 'pearl_creator' ? 0.44 : 0.72,
        metalness: colorway === 'titanium_studio' ? 0.44 : 0.06,
        hdrMetalness: colorway === 'titanium_studio' ? 0.80 : 0.08,
        hdrClearcoat: colorway === 'pearl_creator' ? 0.55 : 0.12,
        microKind: colorway === 'obsidian_pro' ? 'rubber' : 'panel_lines'
    });
    const matMetal = makeMat('mat_mic_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBrass = makeMat('mat_mic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_mic_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matWindscreen = makeMat('mat_mic_windscreen', 'cloth_accent', {
        color: pal.windscreen, roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_mic_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, hdrClearcoat: 0.90, hdrClearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_mic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matOled = makeCanvasDecal('mat_mic_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1219';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A3444';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);

        ctx2d.fillStyle = '#FF3B5C';
        ctx2d.beginPath();
        ctx2d.arc(46, 52, 13, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('REC 00:14:28', 72, 62, 260);

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('2.4G  TX-1', 355, 60, 135);

        const bars = [0.42, 0.68, 0.85, 0.92, 0.76, 0.58, 0.88, 0.96, 0.72, 0.46, 0.62, 0.35];
        const barW = 28;
        const gap = 10;
        const startX = 32;
        const baseY = 232;
        for (let i = 0; i < bars.length; i++) {
            const bh = Math.round(bars[i] * 116);
            ctx2d.fillStyle = i >= 7 ? '#FF9E2C' : glowHex;
            ctx2d.fillRect(startX + i * (barW + gap), baseY - bh, barW, bh);
        }

        ctx2d.fillStyle = '#8FA0B5';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('48kHz / 24-BIT  -12dB', 32, 286, 320);

        ctx2d.strokeStyle = '#6AE89A';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(410, 264, 62, 28);
        ctx2d.fillStyle = '#6AE89A';
        ctx2d.fillRect(416, 270, 44, 16);
        ctx2d.fillRect(472, 272, 6, 12);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.14, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matRearSpec = makeCanvasDecal('mat_mic_rear_spec', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2129';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6A7585';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('CLIP MIC PRO · TX-01', 28, 62, w - 56);
        ctx2d.fillStyle = '#9AA6B5';
        ctx2d.font = '22px sans-serif';
        ctx2d.fillText('INPUT: 5V 1A · 2.4GHz DIGITAL', 28, 106, w - 56);
        ctx2d.fillText('SN: OP3D-2026-MIC884', 28, 142, w - 56);
    }, { width: 512, height: 176, transparent: false, roughness: 0.36, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_pro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mic_body) matByName.mat_mic_body.color.set(p.body);
        if (matByName.mat_mic_metal) matByName.mat_mic_metal.color.set(p.metal);
        if (matByName.mat_mic_brass) matByName.mat_mic_brass.color.set(p.brass);
        if (matByName.mat_mic_plinth) matByName.mat_mic_plinth.color.set(p.plinth);
        if (matByName.mat_mic_windscreen) matByName.mat_mic_windscreen.color.set(p.windscreen);
        if (matByName.mat_mic_glow) {
            matByName.mat_mic_glow.color.set(g);
            setDayEmissive(matByName.mat_mic_glow, g, 0.40);
            setNightEmissive(matByName.mat_mic_glow, g, 1.55);
        }
        if (matByName.mat_mic_oled_decal) {
            setDayEmissive(matByName.mat_mic_oled_decal, g, 0.35);
            setNightEmissive(matByName.mat_mic_oled_decal, g, 1.35);
        }
        if (matByName.mat_mic_plaque_decal) {
            setDayEmissive(matByName.mat_mic_plaque_decal, g, 0.30);
            setNightEmissive(matByName.mat_mic_plaque_decal, g, 1.25);
        }
    });

    // ---- 1. Optional Studio Showcase Charging Pedestal ----
    let plinthMesh = null;
    if (L.hasPedestal) {
        plinthMesh = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, smoothVal), matPlinth));
        plinthMesh.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthMesh);

        const footGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.010 * S, 2, smoothVal);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.012 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const dockCollar = markNamedPart(makeMesh('plinth_dock_collar', makeRoundedBox(L.bodyW * 1.16, 0.044 * S, L.bodyD * 1.32, 0.018 * S, 2, smoothVal), matMetal));
        dockCollar.position.set(0, L.plinthH + 0.014 * S, 0);
        animGroup.add(dockCollar);

        const dockBay = makeMesh('plinth_dock_bay', makeRecessedPanel(L.bodyW * 1.06, 0.052 * S, L.bodyD * 1.18, 0.032 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' }), matPlinth);
        dockBay.position.set(0, L.plinthH + 0.048 * S, 0);
        animGroup.add(dockBay);

        const pogoGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.024 * S], [0.010 * S, 0.030 * S], [0, 0.030 * S]], 10);
        for (const sx of [-1, 1]) {
            const pogo = makeMesh(`dock_pogo_${sx > 0 ? 'l' : 'r'}`, pogoGeo, matBrass);
            pogo.position.set(sx * 0.08 * S, L.plinthH + 0.042 * S, 0);
            animGroup.add(pogo);
        }
        pogoGeo.dispose();

        const dockLed = makeMesh('plinth_charge_led', makeRoundedBox(0.18 * S, 0.016 * S, 0.016 * S, 0.006 * S, 2, 2.4), matGlow, false);
        dockLed.position.set(0, L.plinthH + 0.022 * S, L.bodyD * 0.66 + 0.005 * S);
        animGroup.add(dockLed);

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.38 * S, 0.095 * S, 0.042 * S, 0.012 * S, 2, smoothVal), matMetal));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_mic_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('WIRELESS CLIP MIC', 30, 62, w - 60);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('STUDIO 2.4GHz · LOW NOISE', 30, 108, w - 60);
        }, {
            width: 512, height: 140, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.070 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    // ---- 2. Main Transmitter Body (Primary + Secondary Massing) ----
    const micBody = markNamedPart(makeMesh('mic_body_chassis', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.058 * S, 3, smoothVal), matBody));
    micBody.position.set(0, bodyCenterY, 0);
    animGroup.add(micBody);

    const midBand = markNamedPart(makeMesh('mic_metal_bezel_band', makeRoundedBox(L.bodyW + 0.018 * S, L.bodyH + 0.016 * S, L.bodyD * 0.42, 0.048 * S, 2, smoothVal), matMetal));
    midBand.position.set(0, bodyCenterY, 0);
    animGroup.add(midBand);

    const bottomPad = makeMesh('mic_bottom_pad', makeRoundedBox(L.bodyW * 0.72, 0.024 * S, L.bodyD * 0.72, 0.010 * S, 2, smoothVal), matPlinth);
    bottomPad.position.set(0, L.bodyBaseY + 0.004 * S, 0);
    animGroup.add(bottomPad);

    const padContactGeo = makeRoundedBox(0.055 * S, 0.014 * S, 0.042 * S, 0.005 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`mic_contact_pad_${sx > 0 ? 'l' : 'r'}`, padContactGeo, matBrass);
        pad.position.set(sx * 0.08 * S, L.bodyBaseY - 0.002 * S, 0);
        animGroup.add(pad);
    }
    padContactGeo.dispose();

    // Front OLED Telemetry Bay (proud bezel so recess back clears bodyFrontZ by >= 0.006*S)
    const frontRecessD = 0.040 * S;
    const frontRecessDepth = 0.016 * S;
    const frontRecess = markNamedPart(makeMesh('mic_front_recess', makeRecessedPanel(L.bodyW * 0.80, L.bodyH * 0.56, frontRecessD, 0.028 * S, frontRecessDepth, 0.007 * S, { upAxis: '+z' }), matMetal));
    frontRecess.position.set(0, bodyCenterY + 0.035 * S, bodyFrontZ + 0.006 * S);
    animGroup.add(frontRecess);

    const oledGlass = markNamedPart(makeMesh('mic_front_glass_plate', makeRoundedBox(L.bodyW * 0.70, L.bodyH * 0.45, 0.016 * S, 0.006 * S, 2, 2.5), matGlass));
    oledGlass.position.set(0, bodyCenterY + 0.035 * S, bodyFrontZ + 0.018 * S);
    animGroup.add(oledGlass);

    mountSurfaceDecal('mic_oled_decal', oledGlass, matOled, [L.bodyW * 0.63, L.bodyH * 0.39], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Lower front status LED bar & acoustic vent slots
    const statusLed = makeMesh('mic_status_led_bar', makeRoundedBox(L.bodyW * 0.44, 0.024 * S, 0.018 * S, 0.008 * S, 2, 2.4), matGlow, false);
    statusLed.position.set(0, bodyCenterY - L.bodyH * 0.30, bodyFrontZ + 0.006 * S);
    animGroup.add(statusLed);

    const studGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const rivet = makeMesh(`mic_front_rivet_${sx > 0 ? 'l' : 'r'}`, studGeo, matBrass);
        rivet.position.set(sx * (L.bodyW * 0.34), bodyCenterY - L.bodyH * 0.30, bodyFrontZ + 0.004 * S);
        animGroup.add(rivet);
    }
    studGeo.dispose();

    // ---- 3. Side Hardware Controls (+X Power/Mute/3.5mm TRS, -X USB-C/Pair) ----
    const sideBtnGeo = makeRoundedBox(0.028 * S, 0.085 * S, 0.056 * S, 0.010 * S, 2, smoothVal);
    const btnPower = markNamedPart(makeMesh('mic_btn_power', sideBtnGeo, matBrass));
    btnPower.position.set(L.bodyW * 0.5 + 0.012 * S, bodyCenterY + 0.11 * S, 0);
    const btnLink = makeMesh('mic_btn_link', sideBtnGeo, matPlinth);
    btnLink.position.set(L.bodyW * 0.5 + 0.010 * S, bodyCenterY - 0.03 * S, 0);
    const btnPair = makeMesh('mic_btn_pair', sideBtnGeo, matPlinth);
    btnPair.position.set(-L.bodyW * 0.5 - 0.010 * S, bodyCenterY + 0.10 * S, 0);
    animGroup.add(btnPower, btnLink, btnPair);
    sideBtnGeo.dispose();

    // 3.5mm TRS external lavalier input jack on +X side
    const jackGeo = makeLatheProfile([
        [0, 0],
        [L.rJack * 1.15, 0],
        [L.rJack * 1.15, 0.018 * S],
        [L.rJack * 0.92, 0.028 * S],
        [L.rJack * 0.55, 0.028 * S],
        [L.rJack * 0.50, 0.012 * S],
        [0, 0.012 * S]
    ], 16);
    const trsJack = markNamedPart(makeMesh('mic_trs_jack', jackGeo, matBrass));
    trsJack.rotation.z = -Math.PI * 0.5;
    trsJack.position.set(L.bodyW * 0.5 + 0.002 * S, bodyCenterY - 0.16 * S, 0);
    animGroup.add(trsJack);
    jackGeo.dispose();

    // USB-C port bay on -X side (upAxis: '-x' maps w,h,d directly to X,Y,Z)
    const usbcRecess = markNamedPart(makeMesh('mic_usbc_recess', makeRecessedPanel(0.034 * S, 0.115 * S, 0.058 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '-x' }), matMetal));
    usbcRecess.position.set(-L.bodyW * 0.5 - 0.006 * S, bodyCenterY - 0.10 * S, 0);
    animGroup.add(usbcRecess);

    const usbcTongue = makeMesh('mic_usbc_tongue', makeRoundedBox(0.018 * S, 0.068 * S, 0.014 * S, 0.004 * S, 2, 2.2), matBrass);
    usbcTongue.position.set(-L.bodyW * 0.5 - 0.010 * S, bodyCenterY - 0.10 * S, 0);
    animGroup.add(usbcTongue);

    // ---- 4. Top Acoustic Condenser Capsule & Core Pivot (+Y Crown) ----
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rCapsule * 1.24, 0],
        [L.rCapsule * 1.24, L.capsuleCollarH * 0.65],
        [L.rCapsule * 1.12, L.capsuleCollarH],
        [0, L.capsuleCollarH]
    ], 24);
    const capsuleCollar = markNamedPart(makeMesh('mic_capsule_collar', collarGeo, matMetal));
    capsuleCollar.position.set(0, bodyTopY - 0.012 * S, 0);
    animGroup.add(capsuleCollar);
    collarGeo.dispose();

    const grilleBaseY = bodyTopY + L.capsuleCollarH - 0.018 * S;
    const domeGeo = makeLatheProfile([
        [0, 0],
        [L.rCapsule * 1.02, 0],
        [L.rCapsule * 1.04, L.capsuleDomeH * 0.35],
        [L.rCapsule * 0.94, L.capsuleDomeH * 0.70],
        [L.rCapsule * 0.62, L.capsuleDomeH * 0.92],
        [L.rCapsule * 0.24, L.capsuleDomeH],
        [0, L.capsuleDomeH]
    ], 24);
    const capsuleGrille = markNamedPart(makeMesh('mic_capsule_grille', domeGeo, matBrass));
    capsuleGrille.position.set(0, grilleBaseY, 0);
    animGroup.add(capsuleGrille);
    domeGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const frac = 0.24 + i * 0.26;
        const rRing = L.rCapsule * (1.03 - i * 0.10);
        const ringGeo = new THREE.TorusGeometry(rRing, 0.0085 * S, 8, 24);
        const ringMesh = makeMesh(`mic_grille_ring_${i + 1}`, ringGeo, matMetal);
        ringMesh.rotation.x = Math.PI * 0.5;
        ringMesh.position.set(0, grilleBaseY + L.capsuleDomeH * frac, 0);
        animGroup.add(ringMesh);
        ringGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, grilleBaseY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ledRingGeo = new THREE.TorusGeometry(L.rCapsule * 1.15, 0.011 * S, 8, 24);
    const ledRing = makeMesh('mic_capsule_led_ring', ledRingGeo, matGlow, false);
    ledRing.rotation.x = Math.PI * 0.5;
    corePivot.add(ledRing);
    ledRingGeo.dispose();

    // ---- 5. Optional Plush Furry Windscreen / Deadcat (Structure Knob) ----
    let topAnchorY = grilleBaseY + L.capsuleDomeH;
    if (L.hasWindscreen) {
        const lockRingGeo = makeLatheProfile([
            [0, 0],
            [L.rCapsule * 1.34, 0],
            [L.rCapsule * 1.36, 0.032 * S],
            [L.rCapsule * 1.28, 0.044 * S],
            [0, 0.044 * S]
        ], 20);
        const lockRing = markNamedPart(makeMesh('mic_windscreen_lock_ring', lockRingGeo, matPlinth));
        lockRing.position.set(0, bodyTopY + 0.010 * S, 0);
        animGroup.add(lockRing);
        lockRingGeo.dispose();

        const wsCenterY = grilleBaseY + L.capsuleDomeH * 0.68;
        const wsCoreGeo = makeSmoothBlob(L.rWindscreen, {
            wSeg: 18, hSeg: 14, amp: 0.12, freq: 3.6, scaleX: 1.06, scaleY: 0.96, scaleZ: 1.06, seed: 101
        });
        const wsCore = markNamedPart(makeMesh('mic_windscreen_core', wsCoreGeo, matWindscreen));
        wsCore.position.set(0, wsCenterY, 0);
        animGroup.add(wsCore);

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + 0.28;
            const tuftGeo = makeSmoothBlob(L.rWindscreen * 0.56, {
                wSeg: 12, hSeg: 10, amp: 0.16, freq: 4.2, scaleX: 1.0, scaleY: 0.88, scaleZ: 1.0, seed: 210 + i * 17
            });
            const tuft = makeMesh(`mic_windscreen_tuft_${i + 1}`, tuftGeo, matWindscreen);
            tuft.position.set(
                Math.cos(ang) * L.rWindscreen * 0.58,
                wsCenterY + (i % 2 === 0 ? 0.025 : -0.018) * S,
                Math.sin(ang) * L.rWindscreen * 0.58
            );
            tuft.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
            animGroup.add(tuft);
        }
        topAnchorY = wsCenterY + L.rWindscreen * 1.05;
    }

    // ---- 6. Back-3/4 Articulated Spring-Loaded Alligator Lapel Clip (-Z Face) ----
    const magPlate = markNamedPart(makeMesh('mic_mag_backplate', makeRoundedBox(L.bodyW * 0.74, L.bodyH * 0.30, 0.022 * S, 0.008 * S, 2, smoothVal), matPlinth));
    magPlate.position.set(0, bodyCenterY - L.bodyH * 0.24, bodyBackZ - 0.008 * S);
    animGroup.add(magPlate);

    mountSurfaceDecal('mic_rear_spec_decal', magPlate, matRearSpec, [L.bodyW * 0.64, L.bodyH * 0.22], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const clipHingeY = bodyCenterY + L.bodyH * 0.14;
    const clipHingeZ = bodyBackZ - 0.044 * S;

    const clipSaddle = markNamedPart(makeMesh('mic_clip_saddle', makeRoundedBox(L.clipW * 1.10, 0.14 * S, 0.044 * S, 0.012 * S, 2, smoothVal), matMetal));
    clipSaddle.position.set(0, clipHingeY, bodyBackZ - 0.010 * S);
    animGroup.add(clipSaddle);

    const lugGeo = makeRoundedBox(0.036 * S, 0.088 * S, 0.068 * S, 0.010 * S, 2, smoothVal);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`mic_clip_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
        lug.position.set(sx * (L.clipW * 0.42), clipHingeY, bodyBackZ - 0.026 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const hingePin = makeStrutBetween(
        'mic_clip_hinge_pin',
        [-L.clipW * 0.52, clipHingeY, clipHingeZ],
        [L.clipW * 0.52, clipHingeY, clipHingeZ],
        L.rPin, matBrass, { embed: 0.004 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(hingePin);

    const springGeo = makeLatheProfile([
        [0, 0], [L.rPin * 1.85, 0], [L.rPin * 1.85, 0.072 * S], [0, 0.072 * S]
    ], 12);
    const springCoil = makeMesh('mic_clip_spring_coil', springGeo, matBrass);
    springCoil.rotation.z = Math.PI * 0.5;
    springCoil.position.set(0.036 * S, clipHingeY, clipHingeZ);
    animGroup.add(springCoil);
    springGeo.dispose();

    // Articulated clip_jaw_pivot (zeroed rest pose; static angle sunk into clip_jaw_offset)
    const clipJawPivot = markNamedPart(mountPivotAtLocal('clip_jaw_pivot', animGroup, [0, clipHingeY, clipHingeZ], {
        role: 'hinge_mechanism', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const clipJawOffset = makeOffsetGroup(clipJawPivot, 'clip_jaw_offset', { rot: [0.06, 0, 0], pos: [0, 0, 0] });

    const clipLever = markNamedPart(makeMesh('mic_clip_lever', makeRoundedBox(L.clipW, L.clipLen, 0.036 * S, 0.014 * S, 2, smoothVal), matMetal));
    clipLever.position.set(0, -L.clipLen * 0.14, -0.032 * S);
    clipJawOffset.add(clipLever);

    // Upper thumb-press grip ribs
    const ribGeo = makeRoundedBox(L.clipW * 0.72, 0.016 * S, 0.014 * S, 0.005 * S, 2, 2.2);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`mic_clip_grip_rib_${i + 1}`, ribGeo, matPlinth);
        rib.position.set(0, L.clipLen * 0.24 - i * 0.030 * S, -0.052 * S);
        clipJawOffset.add(rib);
    }
    ribGeo.dispose();

    // Lower rubberized clamping pad & teeth
    const jawPad = makeMesh('mic_clip_jaw_pad', makeRoundedBox(L.clipW * 0.88, 0.11 * S, 0.026 * S, 0.008 * S, 2, smoothVal), matPlinth);
    jawPad.position.set(0, -L.clipLen * 0.48, -0.010 * S);
    clipJawOffset.add(jawPad);

    const toothGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.2);
    for (let i = -1; i <= 1; i++) {
        const tooth = makeMesh(`mic_clip_tooth_${i + 2}`, toothGeo, matMetal);
        tooth.position.set(i * 0.056 * S, -L.clipLen * 0.54, 0.005 * S);
        clipJawOffset.add(tooth);
    }
    toothGeo.dispose();

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, topAnchorY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(micBody, { name: 'col_clip_mic_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (plinthMesh) {
        addAutoCollider(plinthMesh, { name: 'col_clip_mic_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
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