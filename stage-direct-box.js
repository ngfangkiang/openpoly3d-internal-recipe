// Asset: stage_direct_box | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Active/Passive Stage Direct Injection (DI) Box with Bookend Shell, 1/4" & XLR I/O, and Hinged Guard
export const meta = {
    id: 'stage_direct_box',
    name: 'Stage Direct Box',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['audio_interface', 'openable_lid', 'toggle_switch', 'stage_hardware'],
    sceneTags: ['direct_box', 'di_box', 'audio', 'music_stage', 'studio', 'pro_gear', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_stage', options: ['cobalt_stage', 'graphite_pro', 'crimson_vintage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelMode: { type: 'select', group: 'structure', default: 'mono_single', options: ['mono_single', 'stereo_dual'] },
        hasRubberBumpers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Mono DI-48', values: { colorway: 'cobalt_stage', accentColor: '', channelMode: 'mono_single', hasRubberBumpers: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Rack Mono', values: { colorway: 'graphite_pro', accentColor: '', channelMode: 'mono_single', hasRubberBumpers: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Stereo Pro Stage DI', values: { colorway: 'graphite_pro', accentColor: '', channelMode: 'stereo_dual', hasRubberBumpers: true, openAmount: 0.75, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Live Stage Night', values: { colorway: 'cobalt_stage', accentColor: '#00E5FF', channelMode: 'stereo_dual', hasRubberBumpers: true, openAmount: 0.50, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Vintage Dual', values: { colorway: 'crimson_vintage', accentColor: '#FF9E2C', channelMode: 'stereo_dual', hasRubberBumpers: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stage_monitor_wedge', 'xlr_stage_snake', 'studio_audio_interface', 'guitar_pedalboard_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_stage', 'graphite_pro', 'crimson_vintage'], 'cobalt_stage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const channelMode = pick(options.channelMode, ['mono_single', 'stereo_dual'], 'mono_single');
    const hasRubberBumpers = options.hasRubberBumpers !== undefined ? Boolean(options.hasRubberBumpers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);
    const isStereo = channelMode === 'stereo_dual';

    setAppliedOptions({ colorway, accentColor, channelMode, hasRubberBumpers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cobalt_stage: { body: '#2759A8', chassis: '#2B313B', rubber: '#22262D', chrome: '#C6D0DA', brass: '#D4A24C', led: '#00E5FF', ink: '#EEF4FA' },
        graphite_pro: { body: '#3C434F', chassis: '#23272F', rubber: '#1C1F24', chrome: '#CFD7E0', brass: '#D8AA52', led: '#38E57A', ink: '#F2F6FA' },
        crimson_vintage: { body: '#A8323E', chassis: '#2E2A2B', rubber: '#231F20', chrome: '#D0C8BC', brass: '#D4A24C', led: '#FF9E2C', ink: '#FFF4E6' }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_stage;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        S,
        isStereo,
        bodyW: (isStereo ? 0.25 : 0.165) * S,
        bodyH: 0.068 * S,
        bodyD: 0.185 * S,
        shellT: 0.009 * S,
        overhangZ: 0.018 * S,
        footH: 0.011 * S,
        footW: 0.028 * S,
        bayD: 0.018 * S,
        bayRecess: 0.010 * S,
        bayBorder: 0.008 * S,
        rJackNut: 0.011 * S,
        rJackSleeve: 0.0075 * S,
        rJackBore: 0.0046 * S,
        rXlrFlange: 0.018 * S,
        rXlrShroud: 0.013 * S,
        rXlrPin: 0.0018 * S,
        rLed: 0.0048 * S,
        rScrew: 0.0044 * S,
        rLever: 0.0032 * S,
        bumperW: 0.014 * S,
        lidW: (isStereo ? 0.175 : 0.112) * S,
        lidD: 0.044 * S,
        lidT: 0.006 * S
    });

    const bodyBotY = L.footH;
    const bodyCenterY = bodyBotY + L.bodyH * 0.5;
    const topDeckY = bodyBotY + L.bodyH + L.shellT;
    const bayW = L.bodyW - 0.006 * S;
    const bayH = L.bodyH - 0.006 * S;
    const coreD = L.bodyD - L.bayD * 1.4;
    const frontBayZ = coreD * 0.5 + L.bayD * 0.5;
    const frontFaceZ = coreD * 0.5 + L.bayD - L.bayRecess;
    const rearBayZ = -(coreD * 0.5 + L.bayD * 0.5);
    const rearFaceZ = -(coreD * 0.5 + L.bayD - L.bayRecess);

    const matBody = makeMat('mat_di_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.72,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matChassis = makeMat('mat_di_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.58, metalness: 0.28, hdrMetalness: 0.60,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_di_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_di_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_di_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBore = makeMat('mat_di_bore', 'secondary_trim', {
        color: '#111317', roughness: 0.90, metalness: 0.04
    });
    const matGuardGlass = makeMat('mat_di_guard_glass', 'glass_clear', {
        color: '#9ECBE8', roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_di_led', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const decalTopMat = makeCanvasDecal('mat_di_decal_top', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(isStereo ? 'DI-48 DUAL' : 'DI-48 PRO', 42, 92, w - 84);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('ACTIVE DIRECT INJECTION BOX', 42, 134, w - 84);
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(42, 158);
        ctx.lineTo(w - 42, 158);
        ctx.stroke();
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.strokeRect(48, 200, 118, 66);
        ctx.fillText('INST IN', 107, 241, 104);
        ctx.strokeRect(198, 200, 116, 66);
        ctx.fillText('XFMR', 256, 241, 102);
        ctx.strokeRect(346, 200, 118, 66);
        ctx.fillText('XLR OUT', 405, 241, 104);
        ctx.beginPath();
        ctx.moveTo(166, 233); ctx.lineTo(198, 233);
        ctx.moveTo(314, 233); ctx.lineTo(346, 233);
        ctx.stroke();
        ctx.font = '22px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('48V PHANTOM · -15dB PAD · GND LIFT', 42, h - 46, w - 84);
    }, { width: 512, height: 384, roughness: 0.55, metalness: 0.05 });

    const decalFrontMat = makeCanvasDecal('mat_di_decal_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        if (isStereo) {
            ctx.fillText('CH1 IN   THRU   PAD   CH2 IN   THRU', w * 0.5, h * 0.64, w - 24);
        } else {
            ctx.fillText('INPUT     THRU     -15dB     48V', w * 0.5, h * 0.64, w - 24);
        }
    }, { width: 512, height: 96, roughness: 0.55, metalness: 0.05 });

    const decalRearMat = makeCanvasDecal('mat_di_decal_rear', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        if (isStereo) {
            ctx.fillText('BAL OUT 1   GND LIFT   BAL OUT 2', w * 0.5, h * 0.64, w - 24);
        } else {
            ctx.fillText('BALANCED XLR OUT    GND LIFT', w * 0.5, h * 0.64, w - 24);
        }
    }, { width: 512, height: 96, roughness: 0.55, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_stage;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_di_body) matByName.mat_di_body.color.set(p.body);
        if (matByName.mat_di_chassis) matByName.mat_di_chassis.color.set(p.chassis);
        if (matByName.mat_di_rubber) matByName.mat_di_rubber.color.set(p.rubber);
        if (matByName.mat_di_chrome) matByName.mat_di_chrome.color.set(p.chrome);
        if (matByName.mat_di_brass) matByName.mat_di_brass.color.set(p.brass);
        if (matByName.mat_di_led) {
            matByName.mat_di_led.color.set(g);
            setDayEmissive(matByName.mat_di_led, g, 0.35);
            setNightEmissive(matByName.mat_di_led, g, 1.85);
        }
    });

    const chassisCore = markNamedPart(makeMesh(
        'di_inner_chassis',
        makeRoundedBox(L.bodyW - 0.008 * S, L.bodyH - 0.004 * S, coreD, 0.008 * S, 2, 2.5),
        matChassis
    ));
    chassisCore.position.set(0, bodyCenterY, 0);
    animGroup.add(chassisCore);

    const shellD = L.bodyD + L.overhangZ * 2;
    const shellW = L.bodyW + L.shellT * 2;
    const topShell = markNamedPart(makeMesh(
        'di_outer_shell_top',
        bakeConvexEdgeHighlight(makeRoundedBox(shellW, L.shellT, shellD, 0.004 * S, 2, 2.4)),
        matBody
    ));
    topShell.position.set(0, bodyBotY + L.bodyH + L.shellT * 0.5 - 0.002 * S, 0);
    animGroup.add(topShell);

    const sideFlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shellT, L.bodyH + L.shellT * 0.5, shellD, 0.004 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flank = markNamedPart(makeMesh(`di_outer_shell_side_${tag}`, sideFlankGeo, matBody));
        flank.position.set(sgn * (L.bodyW * 0.5 + L.shellT * 0.5 - 0.002 * S), bodyCenterY + L.shellT * 0.2, 0);
        animGroup.add(flank);
    }
    sideFlankGeo.dispose();

    const basePad = makeMesh(
        'di_rubber_base_pad',
        makeRoundedBox(L.bodyW - 0.012 * S, 0.006 * S, L.bodyD - 0.016 * S, 0.003 * S, 1, 2.5),
        matRubber
    );
    basePad.position.set(0, bodyBotY - 0.001 * S, 0);
    animGroup.add(basePad);

    const footGeo = makeLatheProfile([[0, 0], [L.footW * 0.46, 0], [L.footW * 0.52, L.footH], [0, L.footH]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`di_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * (L.bodyW * 0.5 - 0.022 * S), 0, sz * (L.bodyD * 0.5 - 0.024 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const frontBay = markNamedPart(makeMesh(
        'di_front_recess_bay',
        makeRecessedPanel(bayW, bayH, L.bayD, L.bayBorder, L.bayRecess, 0.003 * S, { upAxis: '+z' }),
        matChassis
    ));
    frontBay.position.set(0, bodyCenterY, frontBayZ);
    animGroup.add(frontBay);

    const rearBay = markNamedPart(makeMesh(
        'di_rear_recess_bay',
        makeRecessedPanel(bayW, bayH, L.bayD, L.bayBorder, L.bayRecess, 0.003 * S, { upAxis: '-z' }),
        matChassis
    ));
    rearBay.position.set(0, bodyCenterY, rearBayZ);
    animGroup.add(rearBay);

    const frontLabelStrip = makeMesh(
        'di_front_label_strip',
        makeRoundedBox(bayW - L.bayBorder * 2.4, 0.012 * S, 0.004 * S, 0.0015 * S, 1, 2.5),
        matChassis
    );
    frontLabelStrip.position.set(0, bodyBotY + L.bodyH - 0.015 * S, frontFaceZ + 0.001 * S);
    animGroup.add(frontLabelStrip);

    const rearLabelStrip = makeMesh(
        'di_rear_label_strip',
        makeRoundedBox(bayW - L.bayBorder * 2.4, 0.012 * S, 0.004 * S, 0.0015 * S, 1, 2.5),
        matChassis
    );
    rearLabelStrip.position.set(0, bodyBotY + L.bodyH - 0.015 * S, rearFaceZ - 0.001 * S);
    animGroup.add(rearLabelStrip);

    const nutGeo = makeLatheProfile([[0, 0], [L.rJackNut, 0], [L.rJackNut, 0.005 * S], [L.rJackSleeve, 0.006 * S], [0, 0.006 * S]], 6);
    const sleeveGeo = makeLatheProfile([[0, 0], [L.rJackSleeve, 0], [L.rJackSleeve, 0.011 * S], [0, 0.011 * S]], 12);
    const boreGeo = new THREE.CylinderGeometry(L.rJackBore, L.rJackBore, 0.004 * S, 10);
    const btnColGeo = makeLatheProfile([[0, 0], [0.0075 * S, 0], [0.0075 * S, 0.006 * S], [0, 0.006 * S]], 10);
    const btnCapGeo = makeLatheProfile([[0, 0], [0.0056 * S, 0], [0.0056 * S, 0.010 * S], [0.0042 * S, 0.012 * S], [0, 0.012 * S]], 10);
    const ledBezelGeo = makeLatheProfile([[0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.35, 0.005 * S], [0, 0.005 * S]], 10);
    const ledJewelGeo = new THREE.SphereGeometry(L.rLed, 10, 8);

    const addQuarterInchJack = (tag, xPos, yPos) => {
        const nut = makeMesh(`di_jack_nut_${tag}`, nutGeo, matChrome);
        nut.rotation.x = Math.PI * 0.5;
        nut.position.set(xPos, yPos, frontFaceZ - 0.001 * S);
        const sleeve = makeMesh(`di_jack_sleeve_${tag}`, sleeveGeo, matChrome);
        sleeve.rotation.x = Math.PI * 0.5;
        sleeve.position.set(xPos, yPos, frontFaceZ + 0.001 * S);
        const bore = makeMesh(`di_jack_bore_${tag}`, boreGeo, matBore, false);
        bore.rotation.x = Math.PI * 0.5;
        bore.position.set(xPos, yPos, frontFaceZ + 0.0105 * S);
        animGroup.add(nut, sleeve, bore);
    };

    const frontRowY = bodyCenterY - 0.006 * S;
    const chConfigs = isStereo
        ? [{ id: 'ch1', xIn: -0.088 * S, xThru: -0.052 * S, xBtn: -0.014 * S, xLed: 0.014 * S },
           { id: 'ch2', xIn: 0.052 * S, xThru: 0.088 * S, xBtn: 0.000 * S, xLed: 0.000 * S }]
        : [{ id: 'ch1', xIn: -0.048 * S, xThru: -0.010 * S, xBtn: 0.026 * S, xLed: 0.052 * S }];

    for (const ch of chConfigs) {
        addQuarterInchJack(`${ch.id}_in`, ch.xIn, frontRowY);
        addQuarterInchJack(`${ch.id}_thru`, ch.xThru, frontRowY);
    }

    const padXPositions = isStereo ? [-0.016 * S, 0.016 * S] : [0.026 * S];
    padXPositions.forEach((px, idx) => {
        const col = makeMesh(`di_pad_collar_${idx + 1}`, btnColGeo, matChrome);
        col.rotation.x = Math.PI * 0.5;
        col.position.set(px, frontRowY, frontFaceZ - 0.001 * S);
        const cap = makeMesh(`di_pad_cap_${idx + 1}`, btnCapGeo, matBrass);
        cap.rotation.x = Math.PI * 0.5;
        cap.position.set(px, frontRowY, frontFaceZ + 0.002 * S);
        animGroup.add(col, cap);
    });

    const ledXPositions = isStereo ? [-0.016 * S, 0.016 * S] : [0.052 * S];
    const ledY = isStereo ? bodyCenterY + 0.012 * S : frontRowY;
    ledXPositions.forEach((lx, idx) => {
        const bezel = makeMesh(`di_led_bezel_${idx + 1}`, ledBezelGeo, matChrome);
        bezel.rotation.x = Math.PI * 0.5;
        bezel.position.set(lx, ledY, frontFaceZ - 0.001 * S);
        const jewel = markNamedPart(makeMesh(`di_led_jewel_${idx + 1}`, ledJewelGeo, matLed, false));
        jewel.position.set(lx, ledY, frontFaceZ + 0.004 * S);
        animGroup.add(bezel, jewel);
    });

    nutGeo.dispose(); sleeveGeo.dispose(); boreGeo.dispose();
    btnColGeo.dispose(); btnCapGeo.dispose(); ledBezelGeo.dispose(); ledJewelGeo.dispose();

    const xlrFlangeGeo = makeLatheProfile([[0, 0], [L.rXlrFlange, 0], [L.rXlrFlange, 0.005 * S], [L.rXlrShroud, 0.006 * S], [0, 0.006 * S]], 14);
    const xlrShroudGeo = makeLatheProfile([[0, 0], [L.rXlrShroud, 0], [L.rXlrShroud, 0.012 * S], [0, 0.012 * S]], 14);
    const xlrBoreGeo = new THREE.CylinderGeometry(L.rXlrShroud * 0.78, L.rXlrShroud * 0.78, 0.004 * S, 12);
    const xlrPinGeo = new THREE.CylinderGeometry(L.rXlrPin, L.rXlrPin, 0.011 * S, 6);

    const xlrXs = isStereo ? [-0.072 * S, 0.072 * S] : [-0.032 * S];
    xlrXs.forEach((xx, idx) => {
        const tag = `ch${idx + 1}`;
        const flange = markNamedPart(makeMesh(`di_xlr_flange_${tag}`, xlrFlangeGeo, matChrome));
        flange.rotation.x = -Math.PI * 0.5;
        flange.position.set(xx, frontRowY, rearFaceZ + 0.001 * S);
        const shroud = makeMesh(`di_xlr_shroud_${tag}`, xlrShroudGeo, matChrome);
        shroud.rotation.x = -Math.PI * 0.5;
        shroud.position.set(xx, frontRowY, rearFaceZ - 0.001 * S);
        const xBore = makeMesh(`di_xlr_bore_${tag}`, xlrBoreGeo, matBore, false);
        xBore.rotation.x = -Math.PI * 0.5;
        xBore.position.set(xx, frontRowY, rearFaceZ - 0.0115 * S);
        animGroup.add(flange, shroud, xBore);

        const pinOffsets = [[-0.0045 * S, 0.003 * S], [0.0045 * S, 0.003 * S], [0, -0.0042 * S]];
        pinOffsets.forEach(([px, py], pIdx) => {
            const pin = makeMesh(`di_xlr_pin_${tag}_${pIdx + 1}`, xlrPinGeo, matBrass, false);
            pin.rotation.x = -Math.PI * 0.5;
            pin.position.set(xx + px, frontRowY + py, rearFaceZ - 0.009 * S);
            animGroup.add(pin);
        });
    });
    xlrFlangeGeo.dispose(); xlrShroudGeo.dispose(); xlrBoreGeo.dispose(); xlrPinGeo.dispose();

    const gndX = isStereo ? 0 : 0.036 * S;
    const gndCollarGeo = makeLatheProfile([[0, 0], [0.0085 * S, 0], [0.007 * S, 0.006 * S], [0, 0.006 * S]], 6);
    const gndCollar = makeMesh('di_gnd_collar', gndCollarGeo, matChrome);
    gndCollar.rotation.x = -Math.PI * 0.5;
    gndCollar.position.set(gndX, frontRowY, rearFaceZ + 0.001 * S);
    animGroup.add(gndCollar);
    gndCollarGeo.dispose();

    const guardEarGeo = makeRoundedBox(0.0035 * S, 0.016 * S, 0.015 * S, 0.0012 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const ear = makeMesh(`di_gnd_guard_${sgn > 0 ? 'l' : 'r'}`, guardEarGeo, matChrome);
        ear.position.set(gndX + sgn * 0.0105 * S, frontRowY, rearFaceZ - 0.006 * S);
        animGroup.add(ear);
    }
    guardEarGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [gndX, frontRowY, rearFaceZ - 0.003 * S], {
        role: 'ground_lift_toggle', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-32, 32] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_toggle_offset', { rot: [(openAmount - 0.5) * 0.72, 0, 0] });
    const leverBatGeo = makeLatheProfile([[0, 0], [L.rLever * 0.75, 0], [L.rLever, 0.014 * S], [L.rLever * 1.15, 0.017 * S], [0, 0.0185 * S]], 10);
    const leverBat = markNamedPart(makeMesh('di_gnd_lever_bat', leverBatGeo, matChrome));
    leverBat.rotation.x = -Math.PI * 0.5;
    leverOff.add(leverBat);
    leverBatGeo.dispose();

    const lidHingeZ = L.bodyD * 0.5 - L.lidD + 0.006 * S;
    const hingeBar = makeMesh(
        'di_lid_hinge_bar',
        makeRoundedBox(L.lidW * 0.82, 0.007 * S, 0.008 * S, 0.0025 * S, 1, 2.4),
        matChrome
    );
    hingeBar.position.set(0, topDeckY + 0.002 * S, lidHingeZ);
    animGroup.add(hingeBar);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, topDeckY + 0.004 * S, lidHingeZ], {
        role: 'stage_guard_lid', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });
    const lidFrame = markNamedPart(makeMesh(
        'di_lid_frame',
        makeRecessedPanel(L.lidW, L.lidT, L.lidD, 0.007 * S, L.lidT * 0.65, 0.002 * S, { upAxis: '+y' }),
        matChrome
    ));
    lidFrame.position.set(0, L.lidT * 0.5, L.lidD * 0.5);
    const lidGlass = makeMesh(
        'di_lid_glass',
        makeRoundedBox(L.lidW - 0.016 * S, 0.003 * S, L.lidD - 0.016 * S, 0.001 * S, 1, 2.4),
        matGuardGlass, false
    );
    lidGlass.position.set(0, L.lidT * 0.55, L.lidD * 0.5);
    const lidTab = makeMesh(
        'di_lid_tab',
        makeRoundedBox(0.028 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.4),
        matBrass
    );
    lidTab.position.set(0, L.lidT * 0.5, L.lidD + 0.003 * S);
    lidOff.add(lidFrame, lidGlass, lidTab);

    const screwGeo = makeLatheProfile([[0, 0], [L.rScrew, 0], [L.rScrew, 0.0028 * S], [L.rScrew * 0.65, 0.0042 * S], [0, 0.0042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const screw = makeMesh(`di_side_screw_${tag}`, screwGeo, matChrome);
            screw.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            screw.position.set(sx * (L.bodyW * 0.5 + L.shellT - 0.002 * S), bodyCenterY, sz * (L.bodyD * 0.34));
            animGroup.add(screw);
        }
    }
    screwGeo.dispose();

    if (hasRubberBumpers) {
        const railGeo = makeRoundedBox(L.bumperW, L.bodyH + L.shellT + 0.008 * S, 0.022 * S, 0.005 * S, 2, 2.3);
        const capGeo = makeRoundedBox(L.bumperW + 0.004 * S, 0.010 * S, shellD - 0.024 * S, 0.004 * S, 1, 2.4);
        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            const bx = sx * (L.bodyW * 0.5 + L.shellT + L.bumperW * 0.36);
            for (const sz of [-1, 1]) {
                const corner = makeMesh(`di_bumper_corner_${sTag}_${sz > 0 ? 'f' : 'b'}`, railGeo, matRubber);
                corner.position.set(bx, bodyCenterY + L.shellT * 0.35, sz * (shellD * 0.5 - 0.011 * S));
                animGroup.add(corner);
            }
            const topRail = markNamedPart(makeMesh(`di_bumper_rail_${sTag}`, capGeo, matRubber));
            topRail.position.set(bx, topDeckY + 0.002 * S, 0);
            animGroup.add(topRail);
        }
        railGeo.dispose(); capGeo.dispose();
    }

    mountSurfaceDecal('di_decal_top', topShell, decalTopMat, [L.bodyW * 0.84, L.bodyD * 0.58], {
        face: '+y', surfaceOffset: 0.0022 * S, offsetUV: [0, 0.024 * S]
    });
    mountSurfaceDecal('di_decal_front', frontLabelStrip, decalFrontMat, [bayW - L.bayBorder * 2.8, 0.0105 * S], {
        face: '+z', surfaceOffset: 0.0018 * S
    });
    mountSurfaceDecal('di_decal_rear', rearLabelStrip, decalRearMat, [bayW - L.bayBorder * 2.8, 0.0105 * S], {
        face: '-z', surfaceOffset: 0.0018 * S
    });

    addSocket('top_stack', animGroup, [0, topDeckY, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', lidOff, [0, L.lidT, L.lidD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [0, frontRowY, frontFaceZ + 0.012 * S], [0, 0, 0], { accepts: ['pipe_port', 'prop_small'] });
    addSocket('slot_2', animGroup, [xlrXs[0], frontRowY, rearFaceZ - 0.012 * S], [0, Math.PI, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_di_box_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}