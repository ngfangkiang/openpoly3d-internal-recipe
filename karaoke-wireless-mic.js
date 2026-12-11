// Asset: karaoke_wireless_mic | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'karaoke_wireless_mic',
    name: 'Karaoke Wireless Microphone',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_audio', 'charging_dock'],
    sceneTags: ['karaoke', 'microphone', 'wireless', 'audio', 'ecommerce', 'product', 'stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_stage', options: ['midnight_stage', 'rose_idol', 'champagne_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        grilleSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasChargingDock: { type: 'boolean', group: 'structure', default: true },
        hasPopRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Midnight Stage Pro', values: { colorway: 'midnight_stage', accentColor: '', grilleSize: 1.0, hasChargingDock: true, hasPopRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Handheld Idol Solo', values: { colorway: 'rose_idol', accentColor: '', grilleSize: 0.88, hasChargingDock: false, hasPopRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Champagne VIP Edition', values: { colorway: 'champagne_gold', accentColor: '', grilleSize: 1.18, hasChargingDock: true, hasPopRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night KTV Neon', values: { colorway: 'midnight_stage', accentColor: '#00E5FF', grilleSize: 1.05, hasChargingDock: true, hasPopRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rose Dock Minimal', values: { colorway: 'rose_idol', accentColor: '#FF3B6B', grilleSize: 1.10, hasChargingDock: true, hasPopRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wireless_studio_headphones', 'portable_bluetooth_speaker', 'portable_karaoke_mixer', 'led_ring_light_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_stage', 'rose_idol', 'champagne_gold'], 'midnight_stage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const grilleSize = clamp(options.grilleSize, 0.85, 1.2, 1.0);
    const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
    const hasPopRing = options.hasPopRing !== undefined ? Boolean(options.hasPopRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, grilleSize, hasChargingDock, hasPopRing, nightMode, scale: S });

    const PALETTES = {
        midnight_stage: { body: '#2C3545', grille: '#C4CED8', chrome: '#DCE4EC', rubber: '#1E232B', dock: '#232832', glow: '#00E5FF', label: 'PRO KTV' },
        rose_idol: { body: '#D96B8A', grille: '#F2DCE3', chrome: '#F4C6D2', rubber: '#3A2832', dock: '#2E2229', glow: '#FF3B6B', label: 'IDOL POP' },
        champagne_gold: { body: '#C8A56A', grille: '#E5CFA0', chrome: '#F0DFB8', rubber: '#2C2620', dock: '#27221C', glow: '#FF9E2C', label: 'VIP GOLD' }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_stage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const dockH = hasChargingDock ? 0.16 * S : 0;
    const micBaseY = hasChargingDock ? dockH - 0.032 * S : 0.012 * S;
    const handleH = 0.66 * S;
    const neckY = micBaseY + handleH;
    const rGrille = 0.155 * grilleSize * S;
    const grilleCenterY = neckY + 0.065 * S + rGrille * 0.92;

    const L = strictLayout({
        S,
        dockH,
        rDockBot: 0.27 * S,
        rDockTop: 0.23 * S,
        micBaseY,
        handleH,
        rHandleBot: 0.070 * S,
        rHandleMid: 0.086 * S,
        rHandleTop: 0.104 * S,
        neckY,
        rGrille,
        grilleH: rGrille * 1.12,
        grilleCenterY,
        rCrown: rGrille * 0.34,
        oledY: micBaseY + handleH * 0.68,
        oledW: 0.115 * S,
        oledH: 0.165 * S,
        oledD: 0.036 * S,
        rOrbit: rGrille * 1.55
    });

    const matBody = makeMat('mat_mic_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.88, hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matGrille = makeMat('mat_mic_grille', 'metal_hardware', {
        color: pal.grille, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'woven_basket', normalScale: 1.15
    });
    const matChrome = makeMat('mat_mic_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_mic_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matDock = makeMat('mat_mic_dock', 'secondary_trim', {
        color: pal.dock, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matFoam = makeMat('mat_mic_foam', 'cloth_accent', {
        color: '#252930', roughness: 0.92, metalness: 0.02, microKind: 'cloth'
    });
    const matGlass = makeMat('mat_mic_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_stage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mic_body) matByName.mat_mic_body.color.set(p.body);
        if (matByName.mat_mic_grille) matByName.mat_mic_grille.color.set(p.grille);
        if (matByName.mat_mic_chrome) matByName.mat_mic_chrome.color.set(p.chrome);
        if (matByName.mat_mic_rubber) matByName.mat_mic_rubber.color.set(p.rubber);
        if (matByName.mat_mic_dock) matByName.mat_mic_dock.color.set(p.dock);
        if (matByName.mat_mic_glow) {
            matByName.mat_mic_glow.color.set(g);
            setDayEmissive(matByName.mat_mic_glow, g, 0.38);
            setNightEmissive(matByName.mat_mic_glow, g, 1.55);
        }
    });

    const segRadial = lodSeg(24, 14);

    if (hasChargingDock) {
        const dockProfile = [
            [0, 0],
            [L.rDockBot * 0.94, 0],
            [L.rDockBot, 0.022 * S],
            [L.rDockBot * 0.98, L.dockH * 0.52],
            [L.rDockTop, L.dockH * 0.88],
            [L.rDockTop * 0.92, L.dockH],
            [L.rHandleBot * 1.48, L.dockH],
            [L.rHandleBot * 1.28, L.dockH - 0.042 * S],
            [0, L.dockH - 0.042 * S]
        ];
        const dockBase = markNamedPart(makeMesh('charging_dock_base', makeLatheProfile(dockProfile, segRadial), matDock));
        animGroup.add(dockBase);

        const dockTrimRing = makeMesh('dock_top_trim_ring', new THREE.TorusGeometry(L.rHandleBot * 1.50, 0.012 * S, 8, segRadial), matChrome);
        dockTrimRing.rotation.x = Math.PI * 0.5;
        dockTrimRing.position.set(0, L.dockH - 0.002 * S, 0);
        animGroup.add(dockTrimRing);

        const dockLedRing = makeMesh('dock_status_led_ring', new THREE.TorusGeometry(L.rDockTop * 0.95, 0.008 * S, 8, segRadial), matGlow, false);
        dockLedRing.rotation.x = Math.PI * 0.5;
        dockLedRing.position.set(0, L.dockH * 0.82, 0);
        animGroup.add(dockLedRing);

        const footGeo = makeRoundedBox(0.068 * S, 0.018 * S, 0.068 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const foot = makeMesh(`dock_rubber_foot_${i + 1}`, footGeo, matRubber);
            foot.position.set(Math.cos(ang) * L.rDockBot * 0.72, 0.009 * S, Math.sin(ang) * L.rDockBot * 0.72);
            foot.rotation.y = -ang;
            animGroup.add(foot);
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('dock_plaque_bezel', makeRoundedBox(0.24 * S, 0.074 * S, 0.036 * S, 0.010 * S, 2, 2.6), matChrome));
        mountOnBounds(plaqueHousing, dockBase, '+z', 0.014 * S, [0, -0.008 * S, 0], animGroup);

        const matDockPlaque = makeCanvasDecal('mat_dock_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 52px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(`${pal.label} · UHF DOCK`, w * 0.5, h * 0.52, w - 56);
        }, { width: 512, height: 144, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });
        mountSurfaceDecal('dock_plaque_face', plaqueHousing, matDockPlaque, [0.205 * S, 0.052 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const rearPortBay = markNamedPart(makeMesh('dock_rear_usbc_bay', makeRecessedPanel(0.12 * S, 0.062 * S, 0.032 * S, 0.014 * S, 0.018 * S, 0.005 * S), matRubber));
        rearPortBay.rotation.y = Math.PI;
        rearPortBay.position.set(0, L.dockH * 0.44, -L.rDockBot * 0.94);
        const usbPortSlot = makeMesh('dock_usbc_port_slot', makeRoundedBox(0.044 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.5), matChrome);
        usbPortSlot.position.set(0, L.dockH * 0.44, -L.rDockBot * 0.96);
        const rearChargeLed = makeMesh('dock_rear_charge_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matGlow, false);
        rearChargeLed.position.set(0.036 * S, L.dockH * 0.44, -L.rDockBot * 0.975);
        animGroup.add(rearPortBay, usbPortSlot, rearChargeLed);
    } else {
        const standPad = makeMesh('mic_standalone_base_pad', makeLatheProfile([
            [0, 0],
            [L.rHandleBot * 1.18, 0],
            [L.rHandleBot * 1.24, 0.016 * S],
            [L.rHandleBot * 1.02, 0.036 * S],
            [0, 0.036 * S]
        ], segRadial), matRubber);
        animGroup.add(standPad);
    }

    const tailCapProfile = [
        [0, L.micBaseY],
        [L.rHandleBot * 0.86, L.micBaseY],
        [L.rHandleBot * 0.96, L.micBaseY + 0.024 * S],
        [L.rHandleBot, L.micBaseY + 0.085 * S],
        [0, L.micBaseY + 0.085 * S]
    ];
    const tailCap = markNamedPart(makeMesh('mic_tail_antenna_cap', makeLatheProfile(tailCapProfile, segRadial), matRubber));
    const tailRing = makeMesh('mic_tail_charge_ring', new THREE.TorusGeometry(L.rHandleBot * 0.99, 0.009 * S, 8, segRadial), matChrome);
    tailRing.rotation.x = Math.PI * 0.5;
    tailRing.position.set(0, L.micBaseY + 0.084 * S, 0);
    animGroup.add(tailCap, tailRing);

    const handleProfile = [
        [0, L.micBaseY + 0.075 * S],
        [L.rHandleBot, L.micBaseY + 0.075 * S],
        [L.rHandleMid * 0.96, L.micBaseY + L.handleH * 0.36],
        [L.rHandleMid * 1.02, L.micBaseY + L.handleH * 0.68],
        [L.rHandleTop * 0.98, L.neckY - 0.025 * S],
        [L.rHandleTop * 1.05, L.neckY],
        [0, L.neckY]
    ];
    const handleBody = markNamedPart(makeMesh('mic_handle_barrel', makeLatheProfile(handleProfile, segRadial), matBody));
    animGroup.add(handleBody);

    const gripProfile = [
        [0, L.micBaseY + 0.105 * S],
        [L.rHandleBot * 1.05, L.micBaseY + 0.105 * S],
        [L.rHandleMid * 1.03, L.micBaseY + L.handleH * 0.44],
        [L.rHandleMid * 1.01, L.micBaseY + L.handleH * 0.48],
        [0, L.micBaseY + L.handleH * 0.48]
    ];
    const gripSleeve = markNamedPart(makeMesh('mic_rubber_grip_sleeve', makeLatheProfile(gripProfile, segRadial), matRubber));
    animGroup.add(gripSleeve);

    const oledBezel = markNamedPart(makeMesh('mic_oled_console_bezel', makeRoundedBox(L.oledW, L.oledH, L.oledD, 0.012 * S, 2, 2.6), matRubber));
    oledBezel.position.set(0, L.oledY, L.rHandleMid * 0.92);
    animGroup.add(oledBezel);

    const matOledDecal = makeCanvasDecal('mat_mic_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#090D16';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CH 08', w * 0.5, 76, w - 48);
        ctx2d.fillStyle = '#E6F1FF';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('682.4 MHz', w * 0.5, 132, w - 48);
        const bars = [0.42, 0.78, 0.95, 0.64, 0.86, 0.52, 0.74];
        const barW = 24;
        const startX = (w - (bars.length * 36 - 12)) * 0.5;
        for (let i = 0; i < bars.length; i++) {
            const bh = Math.round(bars[i] * 110);
            ctx2d.fillStyle = i % 2 === 0 ? glowHex : '#FFFFFF';
            ctx2d.fillRect(startX + i * 36, 286 - bh, barW, bh);
        }
        ctx2d.strokeStyle = '#6CE5B1';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(w * 0.30, 316, w * 0.40, 32);
        ctx2d.fillStyle = '#6CE5B1';
        ctx2d.fillRect(w * 0.30 + 6, 322, w * 0.30, 20);
    }, { width: 320, height: 384, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true });
    mountSurfaceDecal('mic_oled_face', oledBezel, matOledDecal, [L.oledW * 0.82, L.oledH * 0.84], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const btnZ = L.rHandleMid * 1.02;
    const pwrY = L.oledY - L.oledH * 0.5 - 0.052 * S;
    const pwrBtn = markNamedPart(makeMesh('mic_power_button', makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.017 * S, 0.022 * S], [0, 0.022 * S]
    ], 14), matChrome));
    pwrBtn.rotation.x = Math.PI * 0.5;
    pwrBtn.position.set(0, pwrY, btnZ);
    const pwrHalo = makeMesh('mic_power_led_ring', new THREE.TorusGeometry(0.025 * S, 0.0045 * S, 8, 18), matGlow, false);
    pwrHalo.position.set(0, pwrY, btnZ + 0.008 * S);

    const volUpBtn = makeMesh('mic_vol_up_btn', makeRoundedBox(0.024 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.5), matChrome);
    volUpBtn.position.set(-0.040 * S, pwrY - 0.058 * S, btnZ * 0.94);
    const volDnBtn = makeMesh('mic_vol_down_btn', makeRoundedBox(0.024 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.5), matChrome);
    volDnBtn.position.set(0.040 * S, pwrY - 0.058 * S, btnZ * 0.94);
    const echoBtn = makeMesh('mic_echo_mode_btn', makeRoundedBox(0.028 * S, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.5), matBody);
    echoBtn.position.set(0, pwrY - 0.058 * S, btnZ * 0.98);
    animGroup.add(pwrBtn, pwrHalo, volUpBtn, volDnBtn, echoBtn);

    const rearBay = markNamedPart(makeMesh('mic_rear_battery_hatch', makeRecessedPanel(0.072 * S, 0.18 * S, 0.026 * S, 0.011 * S, 0.012 * S, 0.004 * S), matRubber));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.oledY - 0.06 * S, -L.rHandleMid * 0.94);
    const rearSpine = makeMesh('mic_rear_grip_spine', makeRoundedBox(0.026 * S, 0.20 * S, 0.022 * S, 0.008 * S, 2, 2.5), matChrome);
    rearSpine.position.set(0, L.micBaseY + L.handleH * 0.28, -L.rHandleBot * 1.02);
    const lanyardLoop = makeMesh('mic_tail_lanyard_eyelet', new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 16), matChrome);
    lanyardLoop.rotation.y = Math.PI * 0.5;
    lanyardLoop.position.set(0, L.micBaseY + 0.058 * S, -L.rHandleBot * 1.04);
    animGroup.add(rearBay, rearSpine, lanyardLoop);

    const neckCollar = markNamedPart(makeMesh('mic_neck_transition_collar', makeLatheProfile([
        [0, L.neckY - 0.012 * S],
        [L.rHandleTop * 1.08, L.neckY - 0.012 * S],
        [L.rHandleTop * 1.18, L.neckY + 0.024 * S],
        [L.rGrille * 0.86, L.neckY + 0.072 * S],
        [0, L.neckY + 0.072 * S]
    ], segRadial), matChrome));
    animGroup.add(neckCollar);

    const glassDiffuser = makeMesh('mic_neck_glass_diffuser', new THREE.TorusGeometry(L.rHandleTop * 1.14, 0.014 * S, 10, segRadial), matGlass, false);
    glassDiffuser.rotation.x = Math.PI * 0.5;
    glassDiffuser.position.set(0, L.neckY + 0.028 * S, 0);
    animGroup.add(glassDiffuser);

    if (hasPopRing) {
        const octPts = [];
        const rOctOut = L.rHandleTop * 1.48;
        const rOctIn = L.rHandleTop * 1.06;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            octPts.push([Math.cos(a) * rOctOut, Math.sin(a) * rOctOut]);
        }
        const octHole = [];
        for (let i = 0; i < 16; i++) {
            const a = -(i / 16) * Math.PI * 2;
            octHole.push([Math.cos(a) * rOctIn, Math.sin(a) * rOctIn]);
        }
        const antiRollGeo = makeBeveledExtrude(octPts, 0.032 * S, 0.008 * S, {
            axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2, holes: [octHole]
        });
        const antiRollRing = markNamedPart(makeMesh('mic_antiroll_bumper_ring', antiRollGeo, matRubber));
        antiRollRing.position.set(0, L.neckY - 0.038 * S, 0);
        animGroup.add(antiRollRing);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.neckY + 0.028 * S, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const eqHalo = makeMesh('mic_eq_glow_halo', new THREE.TorusGeometry(L.rHandleTop * 1.12, 0.008 * S, 8, segRadial), matGlow, false);
        eqHalo.rotation.x = Math.PI * 0.5;
        corePivot.add(eqHalo);

        const studGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const stud = makeMesh(`mic_collar_stud_${i + 1}`, studGeo, matChrome);
            stud.position.set(Math.cos(ang) * L.rHandleTop * 1.38, L.neckY - 0.022 * S, Math.sin(ang) * L.rHandleTop * 1.38);
            animGroup.add(stud);
        }
        studGeo.dispose();

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.grilleCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
        }));
        const waveRingGeo = new THREE.TorusGeometry(L.rOrbit, 0.011 * S, 8, segRadial);
        const waveRing = makeMesh('mic_acoustic_orbit_ring', waveRingGeo, matChrome, false);
        waveRing.rotation.set(0.38, 0, -0.22);
        ringPivot.add(waveRing);
        waveRingGeo.dispose();

        const pipGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        for (const sx of [-1, 1]) {
            const pip = makeMesh(`mic_acoustic_orbit_pip_${sx > 0 ? 'l' : 'r'}`, pipGeo, matGlow, false);
            pip.position.set(sx * L.rOrbit * Math.cos(-0.22), sx * L.rOrbit * Math.sin(-0.22), 0);
            ringPivot.add(pip);
        }
        pipGeo.dispose();
    }

    const foamCore = makeMesh('mic_inner_foam_core', new THREE.SphereGeometry(L.rGrille * 0.86, segRadial, lodSeg(14, 10)), matFoam);
    foamCore.scale.set(1, 1.08, 1);
    foamCore.position.set(0, L.grilleCenterY, 0);
    animGroup.add(foamCore);

    const grillePts = [[0, L.grilleCenterY - L.grilleH * 0.82]];
    const domeSteps = 12;
    for (let i = 0; i <= domeSteps; i++) {
        const t = i / domeSteps;
        const ang = -Math.PI * 0.36 + t * (Math.PI * 0.86);
        const rx = Math.max(0.002 * S, Math.cos(ang) * L.rGrille);
        const ry = L.grilleCenterY + Math.sin(ang) * L.grilleH;
        grillePts.push([rx, ry]);
    }
    grillePts.push([0, L.grilleCenterY + L.grilleH]);
    const grilleMesh = markNamedPart(makeMesh('mic_acoustic_grille_dome', bakeConvexEdgeHighlight(makeLatheProfile(grillePts, segRadial)), matGrille));
    animGroup.add(grilleMesh);

    const equatorBand = markNamedPart(makeMesh('mic_grille_equator_band', new THREE.TorusGeometry(L.rGrille * 1.025, 0.015 * S, 10, segRadial), matChrome));
    equatorBand.rotation.x = Math.PI * 0.5;
    equatorBand.position.set(0, L.grilleCenterY, 0);
    animGroup.add(equatorBand);

    for (let i = 0; i < 4; i++) {
        const az = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const ribPts = [];
        for (let k = 0; k <= 8; k++) {
            const u = k / 8;
            const el = -0.22 + u * (Math.PI * 0.5 + 0.14);
            const rr = L.rGrille * 1.02 * Math.cos(el);
            ribPts.push([Math.cos(az) * rr, L.grilleCenterY + Math.sin(el) * L.grilleH * 1.01, Math.sin(az) * rr]);
        }
        const rib = makeMesh(`mic_grille_rib_${i + 1}`, makeTaperedTube(ribPts, [0.008 * S, 0.006 * S], 12, 6), matChrome);
        animGroup.add(rib);
    }

    const crownY = L.grilleCenterY + L.grilleH - 0.010 * S;
    const crownCap = markNamedPart(makeMesh('mic_crown_medallion_cap', makeLatheProfile([
        [0, crownY],
        [L.rCrown, crownY],
        [L.rCrown * 0.94, crownY + 0.018 * S],
        [0, crownY + 0.018 * S]
    ], 18), matChrome));
    animGroup.add(crownCap);

    const matCrownDecal = makeCanvasDecal('mat_mic_crown_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('KTV', w * 0.5, h * 0.52, w * 0.64);
    }, { size: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
    mountSurfaceDecal('mic_crown_emblem_face', crownCap, matCrownDecal, [L.rCrown * 1.68, L.rCrown * 1.68], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    addSocket('label_anchor', animGroup, [0, L.grilleCenterY + L.grilleH + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.micBaseY + L.handleH * 0.36, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_karaoke_mic_main', type: hasChargingDock ? 'box' : 'capsule', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}