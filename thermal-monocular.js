// Asset: thermal_monocular | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial product showcase: handheld thermal imaging monocular on precision display plinth.
// Articulated flip-up objective lens cap, rotary focus ring, 512px OLED/plaque & circular IR eyepiece reticle.

export const meta = {
    id: 'thermal_monocular',
    name: 'Thermal Imaging Monocular',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'thermal_optics', 'commercial_product'],
    sceneTags: ['thermal', 'monocular', 'optics', 'camera', 'tactical', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_tactical', options: ['obsidian_tactical', 'alpine_rescue', 'ranger_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasRangefinder: { type: 'boolean', group: 'structure', default: true },
        lensCapOpen: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Tactical Pro', values: { colorway: 'obsidian_tactical', accentColor: '', barrelLength: 1.0, hasRangefinder: true, lensCapOpen: 0.75, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Scout', values: { colorway: 'ranger_olive', accentColor: '', barrelLength: 0.85, hasRangefinder: false, lensCapOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpine Long-Range LRF', values: { colorway: 'alpine_rescue', accentColor: '', barrelLength: 1.25, hasRangefinder: true, lensCapOpen: 1.0, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Thermal Active', values: { colorway: 'obsidian_tactical', accentColor: '#FF5E2B', barrelLength: 1.05, hasRangefinder: true, lensCapOpen: 1.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Alpine Slim Monocular', values: { colorway: 'alpine_rescue', accentColor: '#00E5FF', barrelLength: 0.95, hasRangefinder: false, lensCapOpen: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['laser_rangefinder_binocular', 'tactical_helmet_nvg', 'rugged_field_tablet', 'tripod_gimbal_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_tactical', 'alpine_rescue', 'ranger_olive'], 'obsidian_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.85, 1.25, 1.0);
    const hasRangefinder = options.hasRangefinder !== undefined ? Boolean(options.hasRangefinder) : true;
    const lensCapOpen = clamp(options.lensCapOpen, 0.0, 1.0, 0.75);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasRangefinder, lensCapOpen, nightMode, scale: S });

    const PALETTES = {
        obsidian_tactical: {
            body: '#323842',
            rubber: '#20242B',
            metal: '#7D8794',
            trim: '#C94A2B',
            plinth: '#232831',
            lens: '#46315C',
            strap: '#2C313A',
            glow: '#FF6B2B'
        },
        alpine_rescue: {
            body: '#E4E9F0',
            rubber: '#262C34',
            metal: '#9AA6B4',
            trim: '#E05A2B',
            plinth: '#29303B',
            lens: '#2E4A66',
            strap: '#D45428',
            glow: '#00E5FF'
        },
        ranger_olive: {
            body: '#4A5943',
            rubber: '#242922',
            metal: '#6A7268',
            trim: '#D4A24C',
            plinth: '#262B24',
            lens: '#4C3B2A',
            strap: '#384234',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_tactical;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = roleProfile.smoothness || 2.55;

    const plinthH = 0.14 * S;
    const bodyH = 0.27 * S;
    const bodyW = 0.28 * S;
    const bodyLen = 0.44 * barrelLength * S;
    const bodyY = plinthH + 0.34 * S;
    const objLen = 0.19 * barrelLength * S;
    const rObj = 0.125 * S;
    const rLens = 0.094 * S;
    const rEye = 0.088 * S;
    const eyeLen = 0.18 * S;

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH,
        plinthD: 0.88 * S,
        bodyW,
        bodyH,
        bodyLen,
        bodyY,
        bodyFrontZ: bodyLen * 0.5,
        bodyRearZ: -bodyLen * 0.5,
        objLen,
        objFrontZ: bodyLen * 0.5 + objLen,
        rObj,
        rLens,
        rFocus: rObj * 1.07,
        rEye,
        eyeLen,
        eyeRearZ: -bodyLen * 0.5 - eyeLen,
        rLrf: 0.044 * S
    });

    const matBody = makeMat('mat_mono_body', 'primary_surface', {
        color: pal.body, roughness: 0.54, metalness: 0.08, microKind: 'panel_lines', normalScale: 0.35, hdrClearcoat: 0.25
    });
    const matRubber = makeMat('mat_mono_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip', normalScale: 0.6
    });
    const matMetal = makeMat('mat_mono_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_mono_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.76
    });
    const matPlinth = makeMat('mat_mono_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber', normalScale: 0.3
    });
    const matLens = makeMat('mat_mono_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.08, metalness: 0.44, clearcoat: 1.0, clearcoatRoughness: 0.06, hdrClearcoat: 1.0
    });
    const matStrap = makeMat('mat_mono_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', normalScale: 0.45
    });
    const matGlow = makeMat('mat_mono_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_mono_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 30, 10, h - 60);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('THERMAL-X640 PRO', 56, 74, w - 84);
        ctx2d.fillStyle = '#9BA8B8';
        ctx2d.font = '600 24px monospace';
        ctx2d.fillText('640x512 · 12um · F1.0 GERMANIUM', 56, 118, w - 84);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.24, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matOled = makeCanvasDecal('mat_mono_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#090D14';
        ctx2d.fillRect(0, 0, w, h);
        const grad = ctx2d.createLinearGradient(28, 0, w - 28, 0);
        grad.addColorStop(0.0, '#1B1145');
        grad.addColorStop(0.35, '#9A1D6B');
        grad.addColorStop(0.7, '#F06A22');
        grad.addColorStop(1.0, '#FFF1A8');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(28, h - 48, w - 56, 20);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 44px monospace';
        ctx2d.fillText('3.2x  24.8C', 28, 86, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('IRONBOW  LRF 142M  94%', 28, 146, w - 56);
    }, {
        width: 512, height: 224, transparent: false, roughness: 0.14, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matEyepiece = makeCanvasDecal('mat_mono_eyepiece_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = ctx2d.createRadialGradient(cx, cy, 10, cx, cy, w * 0.48);
        rad.addColorStop(0.0, '#FFF0A0');
        rad.addColorStop(0.28, '#F25C1E');
        rad.addColorStop(0.62, '#5E1868');
        rad.addColorStop(1.0, '#0D0B1E');
        ctx2d.fillStyle = rad;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx - w * 0.36, cy);
        ctx2d.lineTo(cx - w * 0.10, cy);
        ctx2d.moveTo(cx + w * 0.10, cy);
        ctx2d.lineTo(cx + w * 0.36, cy);
        ctx2d.moveTo(cx, cy - h * 0.36);
        ctx2d.lineTo(cx, cy - h * 0.10);
        ctx2d.moveTo(cx, cy + h * 0.10);
        ctx2d.lineTo(cx, cy + h * 0.36);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('36.4C', cx, h * 0.84, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.10, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_tactical;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mono_body) matByName.mat_mono_body.color.set(p.body);
        if (matByName.mat_mono_rubber) matByName.mat_mono_rubber.color.set(p.rubber);
        if (matByName.mat_mono_metal) matByName.mat_mono_metal.color.set(p.metal);
        if (matByName.mat_mono_trim) matByName.mat_mono_trim.color.set(p.trim);
        if (matByName.mat_mono_plinth) matByName.mat_mono_plinth.color.set(p.plinth);
        if (matByName.mat_mono_lens) matByName.mat_mono_lens.color.set(p.lens);
        if (matByName.mat_mono_strap) matByName.mat_mono_strap.color.set(p.strap);
        if (matByName.mat_mono_emissive) {
            matByName.mat_mono_emissive.color.set(g);
            setDayEmissive(matByName.mat_mono_emissive, g, 0.38);
            setNightEmissive(matByName.mat_mono_emissive, g, 1.55);
        }
        if (matByName.mat_mono_plaque_decal) {
            setDayEmissive(matByName.mat_mono_plaque_decal, g, 0.18);
            setNightEmissive(matByName.mat_mono_plaque_decal, g, 1.15);
        }
        if (matByName.mat_mono_oled_decal) {
            setDayEmissive(matByName.mat_mono_oled_decal, g, 0.32);
            setNightEmissive(matByName.mat_mono_oled_decal, g, 1.40);
        }
        if (matByName.mat_mono_eyepiece_decal) {
            setDayEmissive(matByName.mat_mono_eyepiece_decal, g, 0.42);
            setNightEmissive(matByName.mat_mono_eyepiece_decal, g, 1.45);
        }
    });

    // ---- 1. Display Plinth, Feet, Spec Plaque & Cradle Stand ----
    const plinthGroup = makeGroup('showcase_plinth_group');
    animGroup.add(plinthGroup);

    const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, smooth), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5 + 0.014 * S, 0);
    plinthGroup.add(plinth);

    const plinthTrim = makeMesh('showcase_plinth_trim', makeRoundedBox(L.plinthW * 0.90, 0.022 * S, L.plinthD * 0.90, 0.012 * S, 2, smooth), matMetal);
    plinthTrim.position.set(0, L.plinthH + 0.018 * S, 0);
    plinthGroup.add(plinthTrim);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`showcase_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.38), 0.014 * S, sz * (L.plinthD * 0.38));
            plinthGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.36 * S, 0.092 * S, 0.036 * S, 0.010 * S, 2, smooth), matMetal));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, -0.004 * S, 0], plinthGroup);
    mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaque, [0.32 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: plinthGroup
    });

    const stemH = L.bodyY - L.bodyH * 0.5 - (L.plinthH + 0.014 * S) + 0.024 * S;
    const stemGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.024 * S],
        [0.058 * S, 0.042 * S], [0.046 * S, stemH * 0.72],
        [0.068 * S, stemH], [0, stemH]
    ], 18);
    const stem = markNamedPart(makeMesh('showcase_cradle_stem', stemGeo, matMetal));
    stem.position.set(0, L.plinthH + 0.014 * S, 0);
    plinthGroup.add(stem);

    const cradleBase = makeMesh('showcase_cradle_clamp', makeRoundedBox(0.15 * S, 0.044 * S, 0.22 * S, 0.012 * S, 2, smooth), matRubber);
    cradleBase.position.set(0, L.bodyY - L.bodyH * 0.5 - 0.012 * S, 0);
    plinthGroup.add(cradleBase);

    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`showcase_cradle_cheek_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.056 * S, 0.16 * S, 0.008 * S, 2, smooth), matMetal);
        cheek.position.set(sx * 0.074 * S, L.bodyY - L.bodyH * 0.5 + 0.010 * S, 0);
        plinthGroup.add(cheek);
    }

    // ---- 2. Main Thermal Monocular Ergonomic Chassis ----
    const monoGroup = makeGroup('monocular_assembly');
    animGroup.add(monoGroup);

    const mainBody = markNamedPart(makeMesh('mono_body_shell', makeRoundedBox(L.bodyW, L.bodyH, L.bodyLen, 0.072 * S, 3, smooth), matBody));
    mainBody.position.set(0, L.bodyY, 0);
    monoGroup.add(mainBody);

    const tripodRail = markNamedPart(makeMesh('mono_tripod_rail', makeRoundedBox(0.11 * S, 0.026 * S, 0.19 * S, 0.007 * S, 2, smooth), matMetal));
    tripodRail.position.set(0, L.bodyY - L.bodyH * 0.5 - 0.002 * S, 0);
    monoGroup.add(tripodRail);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const gripPad = makeMesh(`mono_grip_pad_${tag}`, makeRoundedBox(0.024 * S, L.bodyH * 0.62, L.bodyLen * 0.68, 0.010 * S, 2, smooth), matRubber);
        gripPad.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyY - 0.010 * S, -0.01 * S);
        monoGroup.add(gripPad);

        const louver = makeMesh(`mono_side_louver_${tag}`, makeRecessedPanel(0.024 * S, L.bodyH * 0.24, L.bodyLen * 0.34, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matMetal);
        louver.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.bodyY + L.bodyH * 0.22, 0.04 * S);
        monoGroup.add(louver);
    }

    // Top Control Deck, Tactile Buttons & OLED Status Screen
    const topDeck = markNamedPart(makeMesh('mono_top_deck', makeRoundedBox(L.bodyW * 0.68, 0.048 * S, L.bodyLen * 0.78, 0.016 * S, 2, smooth), matRubber));
    topDeck.position.set(0, L.bodyY + L.bodyH * 0.5 + 0.010 * S, -0.01 * S);
    monoGroup.add(topDeck);

    const buttonBay = makeMesh('mono_button_bay', makeRecessedPanel(L.bodyW * 0.44, 0.024 * S, L.bodyLen * 0.42, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' }), matMetal);
    buttonBay.position.set(0, L.bodyY + L.bodyH * 0.5 + 0.028 * S, 0.065 * S);
    monoGroup.add(buttonBay);

    const btnGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.016 * S, 0.022 * S], [0, 0.022 * S]], 12);
    const btnZOffsets = [0.135, 0.088, 0.041, -0.006];
    for (let i = 0; i < btnZOffsets.length; i++) {
        const isPower = i === 0;
        const btn = makeMesh(`mono_top_btn_${i + 1}`, btnGeo, isPower ? matTrim : matRubber);
        btn.position.set(0, L.bodyY + L.bodyH * 0.5 + 0.028 * S, btnZOffsets[i] * barrelLength * S);
        monoGroup.add(btn);
    }
    btnGeo.dispose();

    const powerLed = makeMesh('mono_power_led', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
    powerLed.position.set(0.045 * S, L.bodyY + L.bodyH * 0.5 + 0.034 * S, 0.135 * barrelLength * S);
    monoGroup.add(powerLed);

    const oledBezel = markNamedPart(makeMesh('mono_oled_bezel', makeRoundedBox(L.bodyW * 0.52, 0.022 * S, 0.115 * S, 0.008 * S, 2, smooth), matMetal));
    oledBezel.position.set(0, L.bodyY + L.bodyH * 0.5 + 0.032 * S, -0.105 * barrelLength * S);
    monoGroup.add(oledBezel);
    mountSurfaceDecal('mono_oled_screen', oledBezel, matOled, [L.bodyW * 0.44, 0.088 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: monoGroup
    });

    // ---- 3. Front Objective Lens Barrel, Focus Ring, Germanium Lens & Flip Cap ----
    const objHousingGeo = makeLatheProfile([
        [0, 0],
        [L.rObj * 1.06, 0],
        [L.rObj * 1.06, L.objLen * 0.24],
        [L.rObj * 0.98, L.objLen * 0.30],
        [L.rObj * 0.98, L.objLen * 0.80],
        [L.rObj * 1.04, L.objLen * 0.86],
        [L.rObj * 1.04, L.objLen],
        [0, L.objLen]
    ], 24);
    const objHousing = markNamedPart(makeMesh('mono_obj_housing', objHousingGeo, matMetal));
    objHousing.rotation.x = Math.PI * 0.5;
    objHousing.position.set(0, L.bodyY, L.bodyFrontZ - 0.015 * S);
    monoGroup.add(objHousing);

    const trimCollarGeo = makeLatheProfile([
        [0, 0], [L.rObj * 1.07, 0], [L.rObj * 1.07, 0.020 * S], [0, 0.020 * S]
    ], 24);
    const trimCollar = makeMesh('mono_obj_trim_ring', trimCollarGeo, matTrim);
    trimCollar.rotation.x = Math.PI * 0.5;
    trimCollar.position.set(0, L.bodyY, L.objFrontZ - 0.034 * S);
    monoGroup.add(trimCollar);

    // Rotary Focus Ring (zeroed pivot at barrel center; child ribs centered at [0,0,0])
    const focusRingZ = L.bodyFrontZ + L.objLen * 0.52;
    const focusPivot = markNamedPart(mountPivotAtLocal('focus_ring_pivot', monoGroup, [0, L.bodyY, focusRingZ], {
        role: 'focus_dial', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const focusBaseGeo = makeLatheProfile([
        [0, -0.044 * S], [L.rFocus, -0.044 * S], [L.rFocus, 0.044 * S], [0, 0.044 * S]
    ], 24);
    const focusBase = makeMesh('mono_focus_ring_base', focusBaseGeo, matRubber);
    focusBase.rotation.x = Math.PI * 0.5;
    focusPivot.add(focusBase);

    const ribGeo = makeRoundedBox(0.016 * S, 0.020 * S, 0.072 * S, 0.005 * S, 2, smooth);
    const ribCount = 12;
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2;
        const rib = makeMesh(`mono_focus_rib_${i + 1}`, ribGeo, matRubber);
        rib.position.set(Math.cos(ang) * L.rFocus, Math.sin(ang) * L.rFocus, 0);
        rib.rotation.z = ang - Math.PI * 0.5;
        focusPivot.add(rib);
    }
    ribGeo.dispose();

    // Recessed Lens Baffle, Domed Germanium IR Objective Lens & Calibration Reticle Core
    const lensBaffleGeo = makeLatheProfile([
        [0, 0], [L.rObj * 0.96, 0], [L.rObj * 0.96, 0.022 * S], [L.rLens * 1.02, 0.022 * S], [0, 0.022 * S]
    ], 24);
    const lensBaffle = makeMesh('mono_lens_baffle', lensBaffleGeo, matRubber);
    lensBaffle.rotation.x = Math.PI * 0.5;
    lensBaffle.position.set(0, L.bodyY, L.objFrontZ - 0.012 * S);
    monoGroup.add(lensBaffle);

    const germLensGeo = makeLatheProfile([
        [0, 0],
        [L.rLens, 0],
        [L.rLens * 0.92, 0.018 * S],
        [L.rLens * 0.65, 0.032 * S],
        [L.rLens * 0.30, 0.040 * S],
        [0, 0.042 * S]
    ], 24);
    const germLens = markNamedPart(makeMesh('mono_germanium_lens', germLensGeo, matLens));
    germLens.rotation.x = Math.PI * 0.5;
    germLens.position.set(0, L.bodyY, L.objFrontZ - 0.004 * S);
    monoGroup.add(germLens);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', monoGroup, [0, L.bodyY, L.objFrontZ + 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const calibRingGeo = new THREE.TorusGeometry(L.rLens * 0.96, 0.0055 * S, 8, 24);
    corePivot.add(makeMesh('mono_calib_ring', calibRingGeo, matGlow, false));
    calibRingGeo.dispose();

    // Articulated Flip-Up Objective Lens Cap (zeroed pivot at top hinge, preview angle in offset)
    const capHingeY = L.bodyY + L.rObj + 0.010 * S;
    const capHingeZ = L.objFrontZ - 0.010 * S;
    const hingeBase = makeMesh('mono_cap_hinge_base', makeRoundedBox(0.056 * S, 0.028 * S, 0.036 * S, 0.008 * S, 2, smooth), matMetal);
    hingeBase.position.set(0, capHingeY - 0.008 * S, capHingeZ - 0.008 * S);
    monoGroup.add(hingeBase);

    const lensCapPivot = markNamedPart(mountPivotAtLocal('lens_cap_pivot', monoGroup, [0, capHingeY, capHingeZ], {
        role: 'hinged_cover', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-130, 0] }
    }));
    const lensCapOffset = makeOffsetGroup(lensCapPivot, 'lens_cap_offset', { rot: [-lensCapOpen * 2.15, 0, 0] });

    const capArm = makeMesh('mono_cap_hinge_arm', makeRoundedBox(0.042 * S, 0.036 * S, 0.022 * S, 0.006 * S, 2, smooth), matRubber);
    capArm.position.set(0, -0.012 * S, 0.012 * S);
    lensCapOffset.add(capArm);

    const capDiskGeo = makeLatheProfile([
        [0, 0], [L.rObj * 1.05, 0], [L.rObj * 1.05, 0.024 * S],
        [L.rObj * 0.94, 0.034 * S], [0, 0.034 * S]
    ], 24);
    const capDisk = markNamedPart(makeMesh('mono_lens_cap_lid', capDiskGeo, matRubber));
    capDisk.rotation.x = Math.PI * 0.5;
    capDisk.position.set(0, -(L.rObj + 0.010 * S), 0.014 * S);
    lensCapOffset.add(capDisk);

    const capTab = makeMesh('mono_lens_cap_tab', makeRoundedBox(0.062 * S, 0.032 * S, 0.018 * S, 0.007 * S, 2, smooth), matTrim);
    capTab.position.set(0, -(L.rObj * 2.08), 0.024 * S);
    lensCapOffset.add(capTab);

    // ---- 4. Rear Ocular Barrel, Diopter Dial & Contoured Rubber Eyecup (BACK 3/4 Hero Detail) ----
    const ocularGeo = makeLatheProfile([
        [0, 0],
        [L.rEye * 1.12, 0],
        [L.rEye * 1.12, L.eyeLen * 0.32],
        [L.rEye * 0.96, L.eyeLen * 0.42],
        [L.rEye * 0.96, L.eyeLen * 0.78],
        [L.rEye * 0.88, L.eyeLen],
        [0, L.eyeLen]
    ], 22);
    const ocularBarrel = markNamedPart(makeMesh('mono_ocular_barrel', ocularGeo, matMetal));
    ocularBarrel.rotation.x = -Math.PI * 0.5;
    ocularBarrel.position.set(0, L.bodyY, L.bodyRearZ + 0.015 * S);
    monoGroup.add(ocularBarrel);

    const diopterZ = L.bodyRearZ - L.eyeLen * 0.42;
    const diopterGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rEye * 1.06, -0.024 * S], [L.rEye * 1.06, 0.024 * S], [0, 0.024 * S]
    ], 20);
    const diopterRing = makeMesh('mono_diopter_ring', diopterGeo, matRubber);
    diopterRing.rotation.x = -Math.PI * 0.5;
    diopterRing.position.set(0, L.bodyY, diopterZ);
    monoGroup.add(diopterRing);

    const nubGeo = makeRoundedBox(0.014 * S, 0.018 * S, 0.038 * S, 0.005 * S, 2, smooth);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const nub = makeMesh(`mono_diopter_nub_${i + 1}`, nubGeo, matMetal);
        nub.position.set(Math.cos(ang) * L.rEye * 1.05, L.bodyY + Math.sin(ang) * L.rEye * 1.05, diopterZ);
        nub.rotation.z = ang - Math.PI * 0.5;
        monoGroup.add(nub);
    }
    nubGeo.dispose();

    const eyecupGeo = makeLatheProfile([
        [0, 0],
        [L.rEye * 0.92, 0],
        [L.rEye * 1.08, 0.036 * S],
        [L.rEye * 1.16, 0.072 * S],
        [L.rEye * 1.04, 0.084 * S],
        [L.rEye * 0.86, 0.072 * S],
        [L.rEye * 0.78, 0.028 * S],
        [0, 0.028 * S]
    ], 24);
    const eyecup = markNamedPart(makeMesh('mono_rubber_eyecup', eyecupGeo, matRubber));
    eyecup.rotation.x = -Math.PI * 0.5;
    eyecup.position.set(0, L.bodyY, L.eyeRearZ + 0.018 * S);
    monoGroup.add(eyecup);

    const eyeDisplayBackingGeo = makeLatheProfile([
        [0, 0], [L.rEye * 0.76, 0], [L.rEye * 0.76, 0.014 * S], [0, 0.014 * S]
    ], 20);
    const eyeDisplayBacking = makeMesh('mono_eyepiece_backing', eyeDisplayBackingGeo, matPlinth);
    eyeDisplayBacking.rotation.x = -Math.PI * 0.5;
    eyeDisplayBacking.position.set(0, L.bodyY, L.eyeRearZ + 0.002 * S);
    monoGroup.add(eyeDisplayBacking);

    mountSurfaceDecal('mono_eyepiece_reticle', eyeDisplayBacking, matEyepiece, [L.rEye * 1.32, L.rEye * 1.32], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: monoGroup
    });

    const diopterDot = makeMesh('mono_diopter_dot', new THREE.SphereGeometry(0.009 * S, 8, 6), matTrim);
    diopterDot.position.set(0, L.bodyY + L.rEye * 1.08, diopterZ);
    monoGroup.add(diopterDot);

    // ---- 5. Left (+X) Ergonomic Hand Strap & Weather-Sealed Port Cover ----
    for (const sz of [-1, 1]) {
        const lug = makeMesh(`mono_strap_lug_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.032 * S, 0.044 * S, 0.036 * S, 0.008 * S, 2, smooth), matMetal);
        lug.position.set(L.bodyW * 0.5 + 0.012 * S, L.bodyY - 0.012 * S, sz * L.bodyLen * 0.34);
        monoGroup.add(lug);
    }

    const strapPts = [
        [L.bodyW * 0.5 + 0.016 * S, L.bodyY - 0.012 * S, L.bodyLen * 0.34],
        [L.bodyW * 0.5 + 0.072 * S, L.bodyY - 0.018 * S, L.bodyLen * 0.18],
        [L.bodyW * 0.5 + 0.088 * S, L.bodyY - 0.022 * S, 0],
        [L.bodyW * 0.5 + 0.072 * S, L.bodyY - 0.018 * S, -L.bodyLen * 0.18],
        [L.bodyW * 0.5 + 0.016 * S, L.bodyY - 0.012 * S, -L.bodyLen * 0.34]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 18, 10, {
        profile: 'strap', aspect: 2.2, widthHint: [0, 1, 0], capEnds: true
    });
    const handStrap = markNamedPart(makeMesh('mono_hand_strap', strapGeo, matStrap));
    monoGroup.add(handStrap);

    const portCover = makeMesh('mono_usbc_port_cover', makeRoundedBox(0.020 * S, 0.048 * S, 0.076 * S, 0.007 * S, 2, smooth), matRubber);
    portCover.position.set(L.bodyW * 0.5 + 0.008 * S, L.bodyY + 0.048 * S, -0.08 * S);
    monoGroup.add(portCover);

    // ---- 6. Right (-X) Modular Laser Rangefinder Pod OR Low-Profile Side Rail ----
    if (hasRangefinder) {
        const lrfX = -(L.bodyW * 0.5 + 0.068 * S);
        const lrfY = L.bodyY + 0.012 * S;
        const lrfLen = 0.25 * barrelLength * S;
        const lrfZ = 0.055 * barrelLength * S;

        const lrfBody = markNamedPart(makeMesh('mono_lrf_pod', makeRoundedBox(0.092 * S, 0.145 * S, lrfLen, 0.024 * S, 2, smooth), matBody));
        lrfBody.position.set(lrfX, lrfY, lrfZ);
        monoGroup.add(lrfBody);

        for (const sz of [-1, 1]) {
            const bridge = makeMesh(`mono_lrf_bridge_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.056 * S, 0.064 * S, 0.052 * S, 0.010 * S, 2, smooth), matMetal);
            bridge.position.set(-(L.bodyW * 0.5 + 0.018 * S), lrfY, lrfZ + sz * (lrfLen * 0.26));
            monoGroup.add(bridge);
        }

        const lrfFrontZ = lrfZ + lrfLen * 0.5;
        const lrfBezelGeo = makeLatheProfile([
            [0, 0], [L.rLrf * 0.82, 0], [L.rLrf * 0.82, 0.024 * S], [L.rLrf * 0.72, 0.028 * S], [0, 0.028 * S]
        ], 16);
        const lrfLensGeo = makeLatheProfile([
            [0, 0], [L.rLrf * 0.62, 0], [L.rLrf * 0.45, 0.014 * S], [0, 0.016 * S]
        ], 14);

        for (const [idx, sy] of [[-1, -0.032], [1, 0.032]].entries()) {
            const bezel = makeMesh(`mono_lrf_bezel_${idx + 1}`, lrfBezelGeo, matMetal);
            bezel.rotation.x = Math.PI * 0.5;
            bezel.position.set(lrfX, lrfY + sy[1] * S, lrfFrontZ - 0.008 * S);
            monoGroup.add(bezel);

            const lens = makeMesh(`mono_lrf_lens_${idx + 1}`, lrfLensGeo, matLens);
            lens.rotation.x = Math.PI * 0.5;
            lens.position.set(lrfX, lrfY + sy[1] * S, lrfFrontZ + 0.012 * S);
            monoGroup.add(lens);
        }
        lrfBezelGeo.dispose();
        lrfLensGeo.dispose();

        const lrfLed = makeMesh('mono_lrf_status_led', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
        lrfLed.position.set(lrfX - 0.044 * S, lrfY + 0.036 * S, lrfZ + lrfLen * 0.22);
        monoGroup.add(lrfLed);
    } else {
        const railBase = markNamedPart(makeMesh('mono_side_rail_base', makeRoundedBox(0.024 * S, 0.048 * S, L.bodyLen * 0.56, 0.006 * S, 2, smooth), matMetal));
        railBase.position.set(-(L.bodyW * 0.5 + 0.010 * S), L.bodyY + 0.010 * S, 0.01 * S);
        monoGroup.add(railBase);

        const lugGeo = makeRoundedBox(0.016 * S, 0.042 * S, 0.024 * S, 0.004 * S, 2, smooth);
        for (let i = 0; i < 4; i++) {
            const zOff = (-0.075 + i * 0.05) * barrelLength * S;
            const tooth = makeMesh(`mono_rail_tooth_${i + 1}`, lugGeo, matMetal);
            tooth.position.set(-(L.bodyW * 0.5 + 0.022 * S), L.bodyY + 0.010 * S, zOff);
            monoGroup.add(tooth);
        }
        lugGeo.dispose();
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, L.bodyY + L.bodyH * 0.5 + 0.22 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('optic_rail', animGroup, [-(L.bodyW * 0.5 + 0.024 * S), L.bodyY + 0.010 * S, 0.01 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(plinthGroup, { name: 'col_monocular_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(monoGroup, { name: 'col_monocular_body', type: 'box', parentNode: animGroup, layer: 'equipment' });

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