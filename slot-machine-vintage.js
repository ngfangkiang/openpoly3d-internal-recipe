// Asset: slot_machine_vintage | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: A beautifully stylized, nostalgic 3D slot machine with rounded contours,
// a physical pull lever, spinning reel drums, custom painted faceplates, and localized night glows.

export const meta = {
    id: 'slot_machine_vintage',
    name: 'Vintage Slot Machine',
    pack: 'retro_tech',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.60,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['placeable_floor', 'interactive_prop', 'retro_tech', 'kinetic_trap_trigger'],
    sceneTags: ['retro', 'vintage', 'slot_machine', 'arcade', 'casino', 'prop', 'toy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
    socketDescriptions: {
        top_stack: 'Top center mounting for coin trays, jackpot lights, or crown ornaments',
        label_anchor: 'Label socket floating above for vintage pricing banners or indicators'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'classic_cherry',
            options: ['classic_cherry', 'vegas_gold', 'mint_retro']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        cabinetWidth: {
            type: 'number',
            group: 'proportion',
            default: 0.72,
            min: 0.60,
            max: 0.88,
            step: 0.04
        },
        leverAngle: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.1
        },
        hasJackpotTopper: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.80,
            max: 1.30,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Cherry Red Cabinet',
            values: { colorway: 'classic_cherry', accentColor: '', cabinetWidth: 0.72, leverAngle: 0.0, hasJackpotTopper: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Mint Countertop',
            values: { colorway: 'mint_retro', accentColor: '', cabinetWidth: 0.60, leverAngle: 0.0, hasJackpotTopper: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Golden Cabinet',
            values: { colorway: 'vegas_gold', accentColor: '', cabinetWidth: 0.88, leverAngle: 0.3, hasJackpotTopper: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Neon Arcade Casino',
            values: { colorway: 'classic_cherry', accentColor: '#FF3B6B', cabinetWidth: 0.74, leverAngle: 0.8, hasJackpotTopper: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gilded Retro Slot',
            values: { colorway: 'vegas_gold', accentColor: '#FF9E2C', cabinetWidth: 0.80, leverAngle: 0.0, hasJackpotTopper: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'arcade_pachinko_cabinet',
        'vintage_jukebox_neon',
        'retro_pinball_table',
        'brass_casino_token'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_cherry', 'vegas_gold', 'mint_retro'], 'classic_cherry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cabinetWidth = clamp(options.cabinetWidth, 0.60, 0.88, 0.72);
    const leverAngle = clamp(options.leverAngle, 0.0, 1.0, 0.0);
    const hasJackpotTopper = options.hasJackpotTopper !== undefined ? Boolean(options.hasJackpotTopper) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.30, 1.0);

    setAppliedOptions({
        colorway, accentColor, cabinetWidth, leverAngle, hasJackpotTopper, nightMode, scale: S
    });

    const PALETTES = {
        classic_cherry: { primary: '#C93B4B', trim: '#D4A24C', metal: '#B8C4D0', dark: '#2E333B', glow: '#FF3B6B' },
        vegas_gold:     { primary: '#D4A24C', trim: '#EEF5FB', metal: '#E2C285', dark: '#1F2228', glow: '#FF9E2C' },
        mint_retro:     { primary: '#56A846', trim: '#8FD3F4', metal: '#EEF5FB', dark: '#2F3540', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_cherry;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Layout configuration
    const L = strictLayout({
        S,
        cabW: cabinetWidth * S,
        cabH: 1.08 * S,
        cabD: 0.68 * S,
        plinthH: 0.08 * S,
        trayW: (cabinetWidth * 0.72) * S,
        trayH: 0.08 * S,
        trayD: 0.16 * S,
        leverLen: 0.44 * S,
        leverR: 0.016 * S,
        ballR: 0.046 * S
    });

    // Material initializations
    const matPrimary = makeMat('mat_slot_primary', 'primary_surface', { color: pal.primary, roughness: 0.38, metalness: 0.10, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_slot_trim', 'secondary_trim', { color: pal.trim, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90 });
    const matMetal = makeMat('mat_slot_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.92 });
    const matDark = makeMat('mat_slot_dark', 'secondary_trim', { color: pal.dark, roughness: 0.82, metalness: 0.05 });
    const matGlow = makeMat('mat_slot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    // Reactive styles
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_cherry;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_slot_primary) matByName.mat_slot_primary.color.set(p.primary);
        if (matByName.mat_slot_trim) matByName.mat_slot_trim.color.set(p.trim);
        if (matByName.mat_slot_metal) matByName.mat_slot_metal.color.set(p.metal);
        if (matByName.mat_slot_dark) matByName.mat_slot_dark.color.set(p.dark);
        if (matByName.mat_slot_glow) {
            matByName.mat_slot_glow.color.set(gHex);
            setDayEmissive(matByName.mat_slot_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_slot_glow, gHex, 1.65);
        }
    });

    // 1. Plinth Base
    const plinth = markNamedPart(makeMesh('slot_base_plinth', makeRoundedBox(L.cabW * 1.04, L.plinthH, L.cabD * 1.04, 0.024 * S, 3, 2.5), matDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Main Cabinet (Chunky box with back lean)
    const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.065 * S, 3, { smoothness: 2.6, taper: 0.94, taperAnchor: 'bottom' });
    const cabinet = markNamedPart(makeMesh('slot_cabinet', cabGeo, matPrimary));
    cabinet.position.set(0, L.plinthH + L.cabH * 0.5, -0.015 * S);
    animGroup.add(cabinet);
    cabGeo.dispose();

    // 3. Side Deco Wings / Trim Columns
    const trimH = L.cabH * 0.94;
    const sideTrimGeo = makeRoundedBox(0.045 * S, trimH, 0.06 * S, 0.016 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const wing = makeMesh(`slot_side_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matTrim);
        wing.position.set(sx * (L.cabW * 0.5 - 0.012 * S), L.plinthH + trimH * 0.5, 0.02 * S);
        animGroup.add(wing);
    }
    sideTrimGeo.dispose();

    // 4. Custom Decal Graphics (Vintage Reels Glass & Paytable Screen)
    const headerDecal = makeCanvasDecal('mat_header_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px Arial';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('JACKPOT', w * 0.5, h * 0.44, w * 0.82);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 36px Courier';
        ctx2d.fillText('7 7 7 - 10000 COINS', w * 0.5, h * 0.78, w * 0.85);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true });

    const headerPanel = makeMesh('slot_header_bezel', makeRoundedBox(L.cabW * 0.84, 0.26 * S, 0.045 * S, 0.016 * S, 2, 2.5), matTrim);
    headerPanel.position.set(0, L.plinthH + L.cabH * 0.82, L.cabD * 0.5 - 0.02 * S);
    animGroup.add(headerPanel);
    mountSurfaceDecal('slot_header_screen', headerPanel, headerDecal, [L.cabW * 0.76, 0.20 * S], { face: '+z', surfaceOffset: 0.0055 * S, parent: animGroup });

    // 5. Reel Windows & Dynamic Drums
    const screenRecess = makeMesh('slot_screen_recess', makeRecessedPanel(L.cabW * 0.84, 0.32 * S, 0.08 * S, 0.024 * S, 0.052 * S, 0.012 * S), matDark);
    screenRecess.position.set(0, L.plinthH + L.cabH * 0.50, L.cabD * 0.5 - 0.038 * S);
    animGroup.add(screenRecess);

    // Dynamic, revolving mechanical slot reels
    const drumR = 0.12 * S;
    const drumW = (L.cabW * 0.18);
    const drumGeo = new THREE.CylinderGeometry(drumR, drumR, drumW, 16, 1);
    drumGeo.rotateZ(Math.PI / 2);

    const reelDecal = makeCanvasDecal('mat_reel_textures', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1F2228';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(4, 4, w - 8, h - 8);
        const icons = ['🍒', '🔔', '7️⃣', '💎', '🍋'];
        ctx2d.font = '72px Arial';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        for (let i = 0; i < icons.length; i++) {
            ctx2d.fillText(icons[i], w * 0.5, (h / icons.length) * (i + 0.5), w * 0.8);
        }
    }, { width: 128, height: 512, roughness: 0.35 });

    for (const rx of [-1, 0, 1]) {
        const drumPivot = markNamedPart(mountPivotAtLocal(`drum_${rx + 2}_pivot`, animGroup, [rx * (L.cabW * 0.22), L.plinthH + L.cabH * 0.50, L.cabD * 0.5 - 0.048 * S], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: 12 + rx * 4, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const drumMesh = makeMesh(`slot_drum_${rx + 2}`, drumGeo, reelDecal);
        drumPivot.add(drumMesh);
    }
    drumGeo.dispose();

    // 6. Coin Entry Slot & Pay Window
    const entryBase = makeMesh('slot_coin_slide', makeRoundedBox(0.24 * S, 0.08 * S, 0.06 * S, 0.012 * S, 2, 2.4), matTrim);
    entryBase.position.set(-L.cabW * 0.24, L.plinthH + L.cabH * 0.28, L.cabD * 0.5 - 0.02 * S);
    const coinSlot = makeMesh('slot_entry_rim', makeRecessedPanel(0.12 * S, 0.03 * S, 0.02 * S, 0.008 * S, 0.015 * S, 0.004 * S), matMetal);
    coinSlot.position.set(-L.cabW * 0.24, L.plinthH + L.cabH * 0.30, L.cabD * 0.5 + 0.012 * S);
    animGroup.add(entryBase, coinSlot);

    // 7. Coin Payout Hopper / Collection Tray at bottom front
    const hopper = makeMesh('slot_hopper_rim', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.022 * S, L.trayH * 0.65, 0.008 * S, { upAxis: '+y' }), matMetal);
    hopper.position.set(0, L.plinthH + L.trayH * 0.5, L.cabD * 0.5 + L.trayD * 0.40);
    animGroup.add(hopper);

    const coinMoundGeo = makeSmoothBlob(L.trayW * 0.24, { wSeg: 10, hSeg: 6, amp: 0.015 * S, freq: 4.0, scaleX: 1.45, scaleY: 0.38, scaleZ: 0.68, seed: 15 });
    const coinMound = makeMesh('slot_coins_hopper_mound', coinMoundGeo, matTrim);
    coinMound.position.set(0, L.plinthH + L.trayH * 0.45, L.cabD * 0.5 + L.trayD * 0.40);
    animGroup.add(coinMound);
    coinMoundGeo.dispose();

    // 8. Kinetic Arm Pull Lever (Hinged Mechanism)
    const leverBracket = makeMesh('slot_lever_casing', makeRoundedBox(0.068 * S, 0.12 * S, 0.068 * S, 0.016 * S, 2, 2.5), matMetal);
    leverBracket.position.set(L.cabW * 0.5 + 0.024 * S, L.plinthH + L.cabH * 0.45, 0);
    animGroup.add(leverBracket);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.cabW * 0.5 + 0.038 * S, L.plinthH + L.cabH * 0.45, 0], {
        role: 'lever_handle', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 85] }, defaultOpenRatio: leverAngle
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_angle_offset', { rot: [leverAngle * 1.48, 0, 0] });

    const handleRod = makeMesh('slot_lever_rod', makeRoundedBox(L.leverR * 2, L.leverLen, L.leverR * 2, L.leverR * 0.85, 2, 2.4), matMetal);
    handleRod.position.set(0, L.leverLen * 0.48, 0);
    const knobGlobe = makeMesh('slot_lever_ball', makeSmoothBlob(L.ballR, { wSeg: 8, hSeg: 6 }), matGlow, false);
    knobGlobe.position.set(0, L.leverLen * 0.94, 0);
    leverOffset.add(handleRod, knobGlobe);

    // 9. Optional Structure Accessory: Glowing Beacon Jackpot Light Crown
    if (hasJackpotTopper) {
        const crownR = 0.062 * S;
        const crownH = 0.11 * S;
        const crownBase = makeMesh('slot_topper_pedestal', makeRoundedBox(0.18 * S, 0.032 * S, 0.18 * S, 0.010 * S, 2, 2.5), matMetal);
        crownBase.position.set(0, L.plinthH + L.cabH + 0.016 * S, -0.015 * S);
        const domeGeo = new THREE.CylinderGeometry(crownR, crownR * 1.25, crownH, 12, 1);
        const lightDome = makeMesh('slot_topper_dome', domeGeo, matGlow, false);
        lightDome.position.set(0, L.plinthH + L.cabH + 0.032 * S + crownH * 0.5, -0.015 * S);
        animGroup.add(crownBase, lightDome);
        domeGeo.dispose();
    }

    // Interactive Sockets & Autocolliders
    addSocket('label_anchor', animGroup, [0, L.plinthH + L.cabH + (hasJackpotTopper ? 0.28 : 0.08) * S, -0.015 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.plinthH + L.cabH + 0.010 * S, -0.015 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_slot_body', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}