// Asset: condenser_mic_pop_filter | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Studio large-diaphragm condenser microphone with suspension shock mount, articulated pop filter, and optional rear acoustic shield.

export const meta = {
    id: 'condenser_mic_pop_filter',
    name: 'Condenser Mic Pop Filter',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['studio_microphone', 'adjustable_pop_filter', 'audio_recording', 'desk_rig'],
    sceneTags: ['microphone', 'condenser', 'pop_filter', 'studio', 'podcast', 'creator_studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_obsidian', options: ['studio_obsidian', 'broadcast_brass', 'creator_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.40, max: 0.60, step: 0.05 },
        hasAcousticShield: { type: 'boolean', group: 'structure', default: true },
        filterStyle: { type: 'select', group: 'structure', default: 'nylon_hoop', options: ['nylon_hoop', 'curved_mesh'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Studio Obsidian Rig',
            values: { colorway: 'studio_obsidian', accentColor: '', standHeight: 0.48, hasAcousticShield: true, filterStyle: 'nylon_hoop', openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Frost Desk Mic',
            values: { colorway: 'creator_frost', accentColor: '', standHeight: 0.40, hasAcousticShield: false, filterStyle: 'curved_mesh', openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Broadcast Brass Tall',
            values: { colorway: 'broadcast_brass', accentColor: '', standHeight: 0.60, hasAcousticShield: true, filterStyle: 'nylon_hoop', openAmount: 0.6, nightMode: false }
        },
        night_or_state: {
            label: 'On-Air Night Session',
            values: { colorway: 'studio_obsidian', accentColor: '#FF3B6B', standHeight: 0.50, hasAcousticShield: true, filterStyle: 'curved_mesh', openAmount: 0.2, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Gooseneck Frost',
            values: { colorway: 'creator_frost', accentColor: '#00E5FF', standHeight: 0.45, hasAcousticShield: false, filterStyle: 'nylon_hoop', openAmount: 0.8, nightMode: false }
        }
    },
    relatedAssets: [
        'studio_ring_light_tripod',
        'broadcast_audio_mixer',
        'studio_monitor_speaker',
        'articulated_boom_arm_desk'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_obsidian', 'broadcast_brass', 'creator_frost'], 'studio_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standHeight = clamp(options.standHeight, 0.40, 0.60, 0.48);
    const hasAcousticShield = options.hasAcousticShield !== undefined ? Boolean(options.hasAcousticShield) : true;
    const filterStyle = pick(options.filterStyle, ['nylon_hoop', 'curved_mesh'], 'nylon_hoop');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, standHeight, hasAcousticShield, filterStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        studio_obsidian: {
            body: '#2C313A',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            rubber: '#1E2229',
            foam: '#3A404B',
            grille: '#464E5B',
            glow: '#FF3B6B'
        },
        broadcast_brass: {
            body: '#3C332D',
            metal: '#C9B38C',
            brass: '#E0AE52',
            rubber: '#26211E',
            foam: '#4A3F38',
            grille: '#6B5C48',
            glow: '#FF9E2C'
        },
        creator_frost: {
            body: '#E8EEF4',
            metal: '#A9B6C4',
            brass: '#D4A24C',
            rubber: '#3C434F',
            foam: '#535B69',
            grille: '#8D99A8',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = 1.0;
    const baseH = 0.038 * S;
    const lowerColH = (standHeight - 0.24) * 0.56;
    const riserBaseY = baseH + lowerColH;
    const upperColH = (standHeight - 0.24) * 0.44;
    const riserStroke = 0.065 * S;

    const L = strictLayout({
        S,
        standHeight,
        hasAcousticShield,
        isNylonHoop: filterStyle === 'nylon_hoop',
        rBase: 0.112 * S,
        baseH,
        rColLow: 0.017 * S,
        rColUp: 0.012 * S,
        lowerColH,
        riserBaseY,
        upperColH,
        riserStroke,
        yokeLocalY: upperColH + 0.022 * S,
        yokeHalfW: 0.068 * S,
        yokeArmH: 0.072 * S,
        rShock: 0.056 * S,
        rMic: 0.032 * S,
        micBodyH: 0.118 * S,
        rGrille: 0.033 * S,
        grilleH: 0.078 * S,
        rFilter: 0.076 * S,
        filterZ: 0.105 * S,
        clampLocalY: upperColH * 0.34,
        shieldR: 0.118 * S,
        shieldH: 0.185 * S
    });

    const matBody = makeMat('mat_mic_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.36,
        metalness: 0.38,
        hdrMetalness: 0.76,
        weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_mic_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_mic_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_mic_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matFoam = makeMat('mat_mic_foam', 'cloth_accent', {
        color: pal.foam,
        roughness: 0.90,
        metalness: 0.01,
        microKind: 'cloth_fold'
    });
    const matGrille = makeMat('mat_mic_grille', 'metal_hardware', {
        color: pal.grille,
        roughness: 0.38,
        metalness: 0.50,
        hdrMetalness: 0.84,
        microKind: 'carbon_weave'
    });
    const matKnurl = makeMat('mat_mic_knurl', 'metal_hardware', {
        color: pal.rubber,
        roughness: 0.44,
        metalness: 0.46,
        hdrMetalness: 0.78,
        microKind: 'knurled_grip'
    });
    const matLed = makeMat('mat_mic_led', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matVuDecal = makeCanvasDecal('mat_vu_meter_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#384354';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const segs = 12;
        const barW = (w - 64) / segs;
        for (let i = 0; i < segs; i++) {
            ctx.fillStyle = i < 7 ? '#34D399' : (i < 10 ? '#FBBF24' : '#FF3B6B');
            ctx.fillRect(32 + i * barW + 4, 34, barW - 8, 56);
        }
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('48V  GAIN  -12dB', 32, h - 24, w - 150);
        ctx.fillStyle = glowHex;
        ctx.textAlign = 'right';
        ctx.fillText('ON AIR', w - 32, h - 24, 120);
    }, {
        width: 512,
        height: 192,
        transparent: false,
        roughness: 0.18,
        metalness: 0.05,
        dayEmissive: '#FFFFFF',
        dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFFFFF',
        nightEmissiveIntensity: 0.72
    });

    const matBadgeDecal = makeCanvasDecal('mat_mic_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1D222B';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#F8FAFC';
        ctx.lineWidth = 8;
        ctx.beginPath();
        const cx = w * 0.5, cy = h * 0.42, r = w * 0.21;
        for (let i = 0; i <= 48; i++) {
            const a = (i / 48) * Math.PI * 2;
            const rad = r * (0.55 + 0.45 * Math.cos(a - Math.PI * 0.5));
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PRO-C1', w * 0.5, h * 0.78, w - 64);
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('CARDIOID', w * 0.5, h * 0.89, w - 64);
    }, {
        width: 256,
        height: 320,
        roughness: 0.34,
        metalness: 0.12
    });

    const matMeshDecal = makeCanvasDecal('mat_pop_mesh_decal', (ctx, w, h) => {
        ctx.fillStyle = '#191D24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2F3643';
        ctx.lineWidth = 3;
        const step = 12;
        for (let x = 0; x <= w; x += step) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = 0; y <= h; y += step) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        ctx.strokeStyle = '#525C6E';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.84,
        metalness: 0.08
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mic_body) matByName.mat_mic_body.color.set(p.body);
        if (matByName.mat_mic_metal) matByName.mat_mic_metal.color.set(p.metal);
        if (matByName.mat_mic_brass) matByName.mat_mic_brass.color.set(p.brass);
        if (matByName.mat_mic_rubber) matByName.mat_mic_rubber.color.set(p.rubber);
        if (matByName.mat_mic_foam) matByName.mat_mic_foam.color.set(p.foam);
        if (matByName.mat_mic_grille) matByName.mat_mic_grille.color.set(p.grille);
        if (matByName.mat_mic_led) {
            matByName.mat_mic_led.color.set(g);
            setDayEmissive(matByName.mat_mic_led, g, 0.28);
            setNightEmissive(matByName.mat_mic_led, g, 1.55);
        }
        if (matByName.mat_vu_meter_decal) {
            setDayEmissive(matByName.mat_vu_meter_decal, '#FFFFFF', 0.18);
            setNightEmissive(matByName.mat_vu_meter_decal, '#FFFFFF', 0.72);
        }
    });

    // ---- 1. Weighted Desk Base Plinth + Front Telemetry Console + Rear XLR Bay ----
    const rubberFootGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 1.02, 0],
        [L.rBase * 1.02, 0.008 * S],
        [L.rBase * 0.98, 0.011 * S],
        [0, 0.011 * S]
    ], 24);
    const rubberFoot = markNamedPart(makeMesh('base_rubber_foot', rubberFootGeo, matRubber));
    animGroup.add(rubberFoot);

    const basePlinthGeo = makeLatheProfile([
        [0, 0.009 * S],
        [L.rBase, 0.009 * S],
        [L.rBase, 0.022 * S],
        [L.rBase * 0.90, L.baseH],
        [L.rColLow * 1.95, L.baseH],
        [L.rColLow * 1.65, L.baseH + 0.014 * S],
        [0, L.baseH + 0.014 * S]
    ], 24);
    const basePlinth = markNamedPart(makeMesh('base_weighted_plinth', bakeConvexEdgeHighlight(basePlinthGeo), matBody));
    animGroup.add(basePlinth);

    const baseTrimGeo = makeLatheProfile([
        [0, L.baseH - 0.004 * S],
        [L.rBase * 0.93, L.baseH - 0.004 * S],
        [L.rBase * 0.93, L.baseH + 0.002 * S],
        [L.rBase * 0.87, L.baseH + 0.002 * S],
        [0, L.baseH + 0.002 * S]
    ], 24);
    const baseTrim = makeMesh('base_brass_trim_ring', baseTrimGeo, matBrass);
    animGroup.add(baseTrim);

    const consoleHousing = markNamedPart(makeMesh(
        'base_vu_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.044 * S, 0.046 * S, 0.006 * S, 2, 2.5)),
        matBody
    ));
    consoleHousing.position.set(0, 0.028 * S, L.rBase * 0.78);
    consoleHousing.rotation.x = -0.34;
    animGroup.add(consoleHousing);
    mountSurfaceDecal('vu_meter_screen_decal', consoleHousing, matVuDecal, [0.088 * S, 0.032 * S], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    const gainKnobGeo = makeLatheProfile([
        [0, 0],
        [0.014 * S, 0],
        [0.014 * S, 0.016 * S],
        [0.011 * S, 0.020 * S],
        [0, 0.020 * S]
    ], 16);
    const gainKnob = markNamedPart(makeMesh('base_gain_knob', gainKnobGeo, matKnurl));
    gainKnob.position.set(0.068 * S, L.baseH - 0.002 * S, 0.042 * S);
    animGroup.add(gainKnob);

    const gainCap = makeMesh('base_gain_cap', new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.004 * S, 12), matBrass);
    gainCap.position.set(0.068 * S, L.baseH + 0.018 * S, 0.042 * S);
    animGroup.add(gainCap);

    const muteBase = makeMesh('base_mute_bezel', makeRoundedBox(0.028 * S, 0.012 * S, 0.028 * S, 0.005 * S, 2, 2.5), matMetal);
    muteBase.position.set(-0.066 * S, L.baseH + 0.003 * S, 0.042 * S);
    const muteCap = markNamedPart(makeMesh('base_mute_button', makeRoundedBox(0.019 * S, 0.009 * S, 0.019 * S, 0.004 * S, 2, 2.5), matLed, false));
    muteCap.position.set(-0.066 * S, L.baseH + 0.010 * S, 0.042 * S);
    animGroup.add(muteBase, muteCap);

    const rearIoPanel = markNamedPart(makeMesh(
        'base_rear_xlr_bay',
        makeRecessedPanel(0.078 * S, 0.034 * S, 0.034 * S, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
        matRubber
    ));
    rearIoPanel.position.set(0, 0.024 * S, -L.rBase * 0.84);
    animGroup.add(rearIoPanel);

    const xlrPortGeo = makeLatheProfile([
        [0, 0],
        [0.011 * S, 0],
        [0.011 * S, 0.012 * S],
        [0.008 * S, 0.014 * S],
        [0, 0.014 * S]
    ], 14);
    const rearXlrJack = makeMesh('base_rear_xlr_jack', xlrPortGeo, matMetal);
    rearXlrJack.rotation.x = -Math.PI * 0.5;
    rearXlrJack.position.set(-0.014 * S, 0.024 * S, -L.rBase * 0.94);
    animGroup.add(rearXlrJack);

    const rearUsbPort = makeMesh('base_rear_usbc_port', makeRoundedBox(0.016 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5), matBrass);
    rearUsbPort.position.set(0.018 * S, 0.024 * S, -L.rBase * 0.95);
    animGroup.add(rearUsbPort);

    // ---- 2. Lower Stand Column & Prismatic Riser Pivot ----
    const lowerColGeo = makeLatheProfile([
        [0, 0],
        [L.rColLow * 1.35, 0],
        [L.rColLow * 1.15, 0.016 * S],
        [L.rColLow, 0.024 * S],
        [L.rColLow, L.lowerColH],
        [0, L.lowerColH]
    ], 16);
    const lowerCol = markNamedPart(makeMesh('stand_lower_column', lowerColGeo, matBody));
    lowerCol.position.set(0, L.baseH + 0.006 * S, 0);
    animGroup.add(lowerCol);

    const clutchGeo = makeLatheProfile([
        [0, 0],
        [L.rColLow * 1.48, 0],
        [L.rColLow * 1.56, 0.010 * S],
        [L.rColLow * 1.56, 0.032 * S],
        [L.rColLow * 1.32, 0.040 * S],
        [0, 0.040 * S]
    ], 16);
    const clutchCollar = markNamedPart(makeMesh('stand_height_clutch', clutchGeo, matKnurl));
    clutchCollar.position.set(0, L.riserBaseY - 0.014 * S, 0);
    animGroup.add(clutchCollar);

    const riserPivot = markNamedPart(mountPivotAtLocal('drawer_riser_pivot', animGroup, [0, L.riserBaseY, 0], {
        role: 'stand_riser_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.riserStroke] },
        defaultOpenRatio: openAmount * 0.5
    }));
    const riserOff = makeOffsetGroup(riserPivot, 'riser_slide_offset', { pos: [0, openAmount * L.riserStroke * 0.5, 0] });

    const upperColGeo = makeLatheProfile([
        [0, -0.020 * S],
        [L.rColUp, -0.020 * S],
        [L.rColUp, L.upperColH + 0.014 * S],
        [L.rColUp * 1.38, L.upperColH + 0.018 * S],
        [L.rColUp * 1.38, L.upperColH + 0.028 * S],
        [0, L.upperColH + 0.028 * S]
    ], 16);
    const upperCol = markNamedPart(makeMesh('stand_upper_riser', upperColGeo, matMetal));
    riserOff.add(upperCol);

    const cableClip = makeMesh('stand_rear_cable_clip', makeRoundedBox(0.028 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.5), matRubber);
    cableClip.position.set(0, L.upperColH * 0.62, -L.rColUp - 0.010 * S);
    riserOff.add(cableClip);

    // ---- 3. Articulated Mic Yoke & Suspension Shock Mount ----
    const micYokePivot = markNamedPart(mountPivotAtLocal('mic_yoke_pivot', riserOff, [0, L.yokeLocalY, 0], {
        role: 'mic_tilt_yoke',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 35] }
    }));
    const micYokeOff = makeOffsetGroup(micYokePivot, 'mic_yoke_offset', { rot: [-openAmount * 0.20, 0, 0] });

    const yokeHub = makeMesh('yoke_center_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.036 * S, 0.006 * S, 2, 2.5)), matBody);
    micYokeOff.add(yokeHub);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armPts = [
            [sgn * 0.016 * S, 0, 0],
            [sgn * L.yokeHalfW, 0.008 * S, 0],
            [sgn * L.yokeHalfW, L.yokeArmH, 0]
        ];
        const yokeArm = makeMesh(
            `yoke_arm_${tag}`,
            makeTaperedTube(armPts, [0.009 * S, 0.0085 * S, 0.008 * S], 14, 10, { profile: 'rect', aspect: 1.35 }),
            matMetal
        );
        micYokeOff.add(yokeArm);

        const thumbKnob = makeMesh(`yoke_thumbscrew_${tag}`, gainKnobGeo, matBrass);
        thumbKnob.rotation.z = -sgn * Math.PI * 0.5;
        thumbKnob.position.set(sgn * (L.yokeHalfW + 0.004 * S), L.yokeArmH - 0.004 * S, 0);
        micYokeOff.add(thumbKnob);
    }

    const shockY = L.yokeArmH;
    const shockOuterPts = [];
    const shockInnerPts = [];
    const ringSegs = 24;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        shockOuterPts.push([Math.cos(a) * L.rShock, shockY, Math.sin(a) * L.rShock]);
        shockInnerPts.push([Math.cos(a) * (L.rMic + 0.008 * S), shockY, Math.sin(a) * (L.rMic + 0.008 * S)]);
    }
    const shockOuterRing = markNamedPart(makeMesh(
        'shock_mount_outer_ring',
        makeTaperedTube(shockOuterPts, 0.0075 * S, 28, 10, { closed: true, profile: 'rect', aspect: 1.5, normalHint: [0, 1, 0] }),
        matBody
    ));
    const shockOuterRingLow = makeMesh(
        'shock_mount_lower_ring',
        makeTaperedTube(shockOuterPts.map(([x, y, z]) => [x, y - 0.036 * S, z]), 0.0065 * S, 28, 10, { closed: true, profile: 'rect', aspect: 1.3, normalHint: [0, 1, 0] }),
        matBody
    );
    const shockInnerRing = makeMesh(
        'shock_mount_inner_collar',
        makeTaperedTube(shockInnerPts, 0.006 * S, 24, 8, { closed: true }),
        matBrass
    );
    micYokeOff.add(shockOuterRing, shockOuterRingLow, shockInnerRing);

    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const ox = Math.cos(a) * L.rShock;
        const oz = Math.sin(a) * L.rShock;
        const ix = Math.cos(a) * (L.rMic + 0.006 * S);
        const iz = Math.sin(a) * (L.rMic + 0.006 * S);
        makeStrutBetween(`shock_pillar_${i}`, [ox, shockY - 0.036 * S, oz], [ox, shockY, oz], 0.005 * S, matMetal, { parent: micYokeOff, embed: 0.004 * S });
        makeStrutBetween(`shock_band_up_${i}`, [ox, shockY, oz], [ix, shockY - 0.028 * S, iz], 0.003 * S, matRubber, { parent: micYokeOff, embed: 0.004 * S });
        makeStrutBetween(`shock_band_dn_${i}`, [ox, shockY - 0.036 * S, oz], [ix, shockY - 0.002 * S, iz], 0.003 * S, matRubber, { parent: micYokeOff, embed: 0.004 * S });
    }

    // ---- 4. Large-Diaphragm Condenser Microphone Body & Capsule Grille ----
    const micBaseY = shockY - 0.056 * S;
    const micBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rMic * 0.52, 0],
        [L.rMic * 0.62, 0.014 * S],
        [L.rMic * 0.88, 0.022 * S],
        [L.rMic * 0.96, 0.034 * S],
        [L.rMic, L.micBodyH - 0.012 * S],
        [L.rMic * 1.04, L.micBodyH],
        [0, L.micBodyH]
    ], 24);
    const micBody = markNamedPart(makeMesh('condenser_mic_body', bakeConvexEdgeHighlight(micBodyGeo), matBody));
    micBody.position.set(0, micBaseY, 0);
    micYokeOff.add(micBody);

    const micXlrTailGeo = makeLatheProfile([
        [0, -0.024 * S],
        [0.011 * S, -0.024 * S],
        [0.013 * S, -0.006 * S],
        [0.015 * S, 0.004 * S],
        [0, 0.004 * S]
    ], 14);
    const micXlrTail = makeMesh('mic_xlr_tail_connector', micXlrTailGeo, matMetal);
    micXlrTail.position.set(0, micBaseY, 0);
    micYokeOff.add(micXlrTail);

    const ledRingPts = [];
    const ledRingY = micBaseY + L.micBodyH - 0.006 * S;
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        ledRingPts.push([Math.cos(a) * (L.rMic * 1.04), ledRingY, Math.sin(a) * (L.rMic * 1.04)]);
    }
    const onAirRing = markNamedPart(makeMesh(
        'mic_on_air_led_ring',
        makeTaperedTube(ledRingPts, 0.0038 * S, 24, 8, { closed: true }),
        matLed,
        false
    ));
    micYokeOff.add(onAirRing);

    const micBadgePlate = makeMesh(
        'mic_front_badge_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.046 * S, 0.010 * S, 0.003 * S, 1, 2.5)),
        matMetal
    );
    micBadgePlate.position.set(0, micBaseY + L.micBodyH * 0.56, L.rMic - 0.001 * S);
    micYokeOff.add(micBadgePlate);
    mountSurfaceDecal('mic_badge_decal', micBadgePlate, matBadgeDecal, [0.032 * S, 0.040 * S], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    const rearSwitchPanel = makeMesh(
        'mic_rear_pad_switches',
        makeRecessedPanel(0.030 * S, 0.034 * S, 0.010 * S, 0.005 * S, 0.005 * S, 0.002 * S, { upAxis: '-z' }),
        matRubber
    );
    rearSwitchPanel.position.set(0, micBaseY + L.micBodyH * 0.56, -(L.rMic - 0.001 * S));
    micYokeOff.add(rearSwitchPanel);

    const grilleBaseY = micBaseY + L.micBodyH;
    const grilleCollarGeo = makeLatheProfile([
        [0, -0.004 * S],
        [L.rGrille * 1.06, -0.004 * S],
        [L.rGrille * 1.08, 0.009 * S],
        [L.rGrille * 0.98, 0.013 * S],
        [0, 0.013 * S]
    ], 24);
    const grilleCollar = makeMesh('mic_grille_collar', grilleCollarGeo, matBrass);
    grilleCollar.position.set(0, grilleBaseY, 0);
    micYokeOff.add(grilleCollar);

    const grilleDomeGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rGrille * 0.98, 0.008 * S],
        [L.rGrille, 0.022 * S],
        [L.rGrille * 0.99, L.grilleH * 0.62],
        [L.rGrille * 0.86, L.grilleH * 0.84],
        [L.rGrille * 0.52, L.grilleH * 0.97],
        [0, L.grilleH]
    ], 24);
    const grilleDome = markNamedPart(makeMesh('mic_capsule_grille_dome', grilleDomeGeo, matGrille));
    grilleDome.position.set(0, grilleBaseY, 0);
    micYokeOff.add(grilleDome);

    const grilleCrown = makeMesh('mic_grille_crown_ring', makeLatheProfile([
        [0, L.grilleH - 0.008 * S],
        [L.rGrille * 0.50, L.grilleH - 0.008 * S],
        [L.rGrille * 0.38, L.grilleH + 0.004 * S],
        [0, L.grilleH + 0.005 * S]
    ], 18), matBrass);
    grilleCrown.position.set(0, grilleBaseY, 0);
    micYokeOff.add(grilleCrown);

    for (const ang of [0, Math.PI * 0.5]) {
        const ribPts = [];
        for (let i = 0; i <= 12; i++) {
            const t = i / 12;
            const theta = -Math.PI * 0.5 + t * Math.PI;
            const r = L.rGrille * 1.02;
            const rx = Math.sin(theta) * r;
            const ry = grilleBaseY + 0.012 * S + Math.cos(theta) * (L.grilleH - 0.010 * S);
            ribPts.push([rx * Math.cos(ang), ry, rx * Math.sin(ang)]);
        }
        const rib = makeMesh(
            `mic_grille_guard_rib_${ang === 0 ? 'x' : 'z'}`,
            makeTaperedTube(ribPts, 0.0036 * S, 18, 8),
            matMetal
        );
        micYokeOff.add(rib);
    }

    const xlrCablePts = [
        [0, micBaseY - 0.020 * S, 0],
        [-0.012 * S, micBaseY - 0.048 * S, -0.032 * S],
        [-0.014 * S, -0.025 * S, -0.044 * S],
        [-0.014 * S, -L.yokeLocalY + L.upperColH * 0.62, -L.rColUp - 0.018 * S]
    ];
    const xlrCable = makeMesh('mic_braided_xlr_cable', makeTaperedTube(xlrCablePts, 0.005 * S, 18, 8), matRubber);
    micYokeOff.add(xlrCable);

    // ---- 5. Articulated Pop Filter Assembly (lever_pivot -> pop_filter_offset) ----
    const capsuleCenterYInRiser = L.yokeLocalY + grilleBaseY + L.grilleH * 0.52;
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', riserOff, [0, L.clampLocalY, 0], {
        role: 'pop_filter_swing_arm',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-85, 85] },
        defaultOpenRatio: openAmount
    }));
    const popFilterOff = makeOffsetGroup(leverPivot, 'pop_filter_offset', { rot: [0, openAmount * 0.92, 0] });

    const clampHub = markNamedPart(makeMesh(
        'pop_filter_clamp_hub',
        bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.036 * S, 0.048 * S, 0.007 * S, 2, 2.5)),
        matBody
    ));
    clampHub.position.set(0, 0, 0.006 * S);
    popFilterOff.add(clampHub);

    const clampScrew = makeMesh('pop_filter_clamp_screw', gainKnobGeo, matBrass);
    clampScrew.rotation.z = -Math.PI * 0.5;
    clampScrew.position.set(0.022 * S, 0, 0.006 * S);
    popFilterOff.add(clampScrew);

    const filterRelY = capsuleCenterYInRiser - L.clampLocalY;

    if (L.isNylonHoop) {
        const neckPts = [
            [0, 0, 0.026 * S],
            [0.052 * S, filterRelY * 0.22, 0.078 * S],
            [0.068 * S, filterRelY * 0.56, L.filterZ + 0.018 * S],
            [0.024 * S, filterRelY - L.rFilter * 0.96, L.filterZ],
            [0, filterRelY - L.rFilter * 0.92, L.filterZ]
        ];
        const gooseneck = markNamedPart(makeMesh(
            'pop_filter_gooseneck',
            makeTaperedTube(neckPts, [0.0085 * S, 0.008 * S, 0.0075 * S, 0.007 * S, 0.007 * S], 24, 10),
            matKnurl
        ));
        popFilterOff.add(gooseneck);

        const curve = new THREE.CatmullRomCurve3(neckPts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
        const collarRingGeo = new THREE.TorusGeometry(0.0086 * S, 0.0022 * S, 6, 12);
        for (let i = 1; i <= 7; i++) {
            const t = i / 8;
            const pt = curve.getPoint(t);
            const tan = curve.getTangent(t).normalize();
            const ring = makeMesh(`gooseneck_rib_${i}`, collarRingGeo, matMetal);
            ring.position.copy(pt);
            ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan);
            popFilterOff.add(ring);
        }

        const hoopBracket = makeMesh(
            'pop_filter_neck_bracket',
            bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.020 * S, 0.005 * S, 1, 2.5)),
            matBrass
        );
        hoopBracket.position.set(0, filterRelY - L.rFilter, L.filterZ);
        popFilterOff.add(hoopBracket);

        const hoopPts = [];
        for (let i = 0; i < 28; i++) {
            const a = (i / 28) * Math.PI * 2;
            hoopPts.push([Math.cos(a) * L.rFilter, filterRelY + Math.sin(a) * L.rFilter, L.filterZ]);
        }
        const outerHoop = markNamedPart(makeMesh(
            'pop_filter_outer_hoop',
            makeTaperedTube(hoopPts, 0.0075 * S, 32, 10, { closed: true, profile: 'rect', aspect: 1.45, normalHint: [0, 0, 1] }),
            matBody
        ));
        const innerHoop = makeMesh(
            'pop_filter_trim_hoop',
            makeTaperedTube(hoopPts.map(([x, y, z]) => [x * 0.91, filterRelY + (y - filterRelY) * 0.91, z]), 0.0032 * S, 28, 8, { closed: true }),
            matBrass
        );
        popFilterOff.add(outerHoop, innerHoop);

        const meshDiscGeo = new THREE.CylinderGeometry(L.rFilter * 0.92, L.rFilter * 0.92, 0.006 * S, 24);
        meshDiscGeo.rotateX(Math.PI * 0.5);
        const meshDisc = markNamedPart(makeMesh('pop_filter_mesh_disc', meshDiscGeo, matRubber));
        meshDisc.position.set(0, filterRelY, L.filterZ);
        popFilterOff.add(meshDisc);

        mountSurfaceDecal('pop_mesh_front_decal', meshDisc, matMeshDecal, [L.rFilter * 1.70, L.rFilter * 1.70], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045
        });
        mountSurfaceDecal('pop_mesh_back_decal', meshDisc, matMeshDecal, [L.rFilter * 1.70, L.rFilter * 1.70], {
            face: '-z',
            shape: 'circle',
            surfaceOffset: 0.0045
        });
    } else {
        const bracketPts = [
            [0, 0, 0.024 * S],
            [0, filterRelY * 0.42, 0.072 * S],
            [0, filterRelY - 0.062 * S, L.filterZ - 0.012 * S]
        ];
        const curvedArm = markNamedPart(makeMesh(
            'curved_filter_mount_arm',
            makeTaperedTube(bracketPts, [0.008 * S, 0.007 * S, 0.007 * S], 16, 10, { profile: 'rect', aspect: 1.4 }),
            matMetal
        ));
        popFilterOff.add(curvedArm);

        const curvedR = 0.078 * S;
        const curvedH = 0.118 * S;
        const arcSegs = 16;
        const arcPtsTop = [];
        const arcPtsBot = [];
        const arcPtsMid = [];
        for (let i = 0; i <= arcSegs; i++) {
            const a = -0.92 + (i / arcSegs) * 1.84;
            const ax = Math.sin(a) * curvedR;
            const az = (L.filterZ - curvedR) + Math.cos(a) * curvedR;
            arcPtsTop.push([ax, filterRelY + curvedH * 0.5, az]);
            arcPtsBot.push([ax, filterRelY - curvedH * 0.5, az]);
            arcPtsMid.push([ax, filterRelY, az]);
        }
        const topRim = makeMesh('curved_filter_top_rim', makeTaperedTube(arcPtsTop, 0.0055 * S, 18, 8), matBody);
        const botRim = makeMesh('curved_filter_bot_rim', makeTaperedTube(arcPtsBot, 0.0055 * S, 18, 8), matBody);
        const midBand = makeMesh('curved_filter_brass_band', makeTaperedTube(arcPtsMid, 0.0038 * S, 18, 8), matBrass);
        popFilterOff.add(topRim, botRim, midBand);

        for (let i = 0; i <= 8; i++) {
            const a = -0.88 + (i / 8) * 1.76;
            const ax = Math.sin(a) * curvedR;
            const az = (L.filterZ - curvedR) + Math.cos(a) * curvedR;
            const slat = makeMesh(
                `curved_filter_slat_${i}`,
                makeRoundedBox(0.016 * S, curvedH, 0.005 * S, 0.002 * S, 1, 2.5),
                matGrille
            );
            slat.position.set(ax, filterRelY, az);
            slat.rotation.y = a;
            popFilterOff.add(slat);
        }
    }

    // ---- 6. Optional Rear Acoustic Isolation Reflection Shield ----
    if (L.hasAcousticShield) {
        const shieldGroup = makeGroup('acoustic_shield_group');
        shieldGroup.position.set(0, capsuleCenterYInRiser - 0.012 * S, 0);
        riserOff.add(shieldGroup);

        makeStrutBetween(
            'shield_rear_boom_strut',
            [0, -(capsuleCenterYInRiser - L.yokeLocalY) - 0.010 * S, -0.010 * S],
            [0, -0.025 * S, -L.shieldR],
            0.008 * S,
            matMetal,
            { parent: shieldGroup, embed: 0.008 * S }
        );

        const panelCount = 5;
        const arcSpan = 2.05;
        for (let i = 0; i < panelCount; i++) {
            const t = (i / (panelCount - 1)) - 0.5;
            const ang = Math.PI + t * arcSpan;
            const px = Math.sin(ang) * L.shieldR;
            const pz = Math.cos(ang) * L.shieldR;
            const shellW = 0.056 * S;

            const outerShell = markNamedPart(makeMesh(
                `acoustic_shield_panel_${i}`,
                bakeConvexEdgeHighlight(makeRoundedBox(shellW, L.shieldH, 0.012 * S, 0.004 * S, 2, 2.5)),
                matBody
            ));
            outerShell.position.set(px, 0, pz);
            outerShell.rotation.y = ang;
            shieldGroup.add(outerShell);

            const foamBacking = makeMesh(
                `acoustic_foam_pad_${i}`,
                makeRoundedBox(shellW * 0.90, L.shieldH * 0.90, 0.016 * S, 0.004 * S, 1, 2.4),
                matFoam
            );
            foamBacking.position.set(Math.sin(ang) * (L.shieldR - 0.013 * S), 0, Math.cos(ang) * (L.shieldR - 0.013 * S));
            foamBacking.rotation.y = ang;
            shieldGroup.add(foamBacking);

            for (const wy of [-0.050 * S, 0, 0.050 * S]) {
                const wedge = makeMesh(
                    `acoustic_foam_wedge_${i}_${wy === 0 ? 'm' : (wy > 0 ? 't' : 'b')}`,
                    makeRoundedBox(shellW * 0.82, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.2),
                    matFoam
                );
                wedge.position.set(Math.sin(ang) * (L.shieldR - 0.024 * S), wy, Math.cos(ang) * (L.shieldR - 0.024 * S));
                wedge.rotation.y = ang;
                shieldGroup.add(wedge);
            }
        }

        const rearSpine = makeMesh(
            'acoustic_shield_rear_spine',
            bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.shieldH * 0.84, 0.018 * S, 0.005 * S, 1, 2.5)),
            matBrass
        );
        rearSpine.position.set(0, 0, -(L.shieldR + 0.010 * S));
        shieldGroup.add(rearSpine);
    }

    // ---- 7. Sockets & Physics Colliders ----
    addSocket('slot_1', animGroup, [-0.014 * S, 0.024 * S, -L.rBase * 0.98], [0, Math.PI, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_2', micYokeOff, [0, ledRingY, L.rMic * 1.06], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('top_stack', animGroup, [0, L.baseH + 0.004 * S, -0.058 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_mic_rig_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(popFilterOff, { name: 'col_pop_filter_arm', type: 'box', parentNode: popFilterOff, layer: 'mechanism' });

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