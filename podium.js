// Asset: podium | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'podium',
    name: 'Auditorium Speaker Podium',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['speaker_lectern', 'openable_drawer', 'hinged_door', 'surface_placement'],
    sceneTags: ['podium', 'lectern', 'campus', 'auditorium', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'oak_slate', 'ebony_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podiumWidth: { type: 'number', group: 'proportion', default: 0.76, min: 0.64, max: 0.92, step: 0.04 },
        hasMicAndLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Auditorium Podium', values: { colorway: 'walnut_brass', accentColor: '', podiumWidth: 0.76, hasMicAndLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lecture Stand', values: { colorway: 'oak_slate', accentColor: '', podiumWidth: 0.64, hasMicAndLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Ceremony Lectern', values: { colorway: 'ebony_gold', accentColor: '', podiumWidth: 0.92, hasMicAndLamp: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Keynote Mode', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', podiumWidth: 0.80, hasMicAndLamp: true, openAmount: 0.40, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Oak Lectern', values: { colorway: 'oak_slate', accentColor: '#00E5FF', podiumWidth: 0.84, hasMicAndLamp: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['auditorium_seat', 'chalkboard_easel', 'trophy_display_case', 'stage_microphone_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'oak_slate', 'ebony_gold'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podiumWidth = clamp(options.podiumWidth, 0.64, 0.92, 0.76);
    const hasMicAndLamp = options.hasMicAndLamp !== undefined ? Boolean(options.hasMicAndLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, podiumWidth, hasMicAndLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#7B4E2B', woodDark: '#52321A', brass: '#D4A24C', steel: '#363C46', leather: '#2F4842', sealBg: '#3D2414', glow: '#FF9E2C' },
        oak_slate: { wood: '#B98D5B', woodDark: '#7C5A34', brass: '#B8C4D0', steel: '#414A58', leather: '#2E4F7A', sealBg: '#2A3442', glow: '#00E5FF' },
        ebony_gold: { wood: '#353840', woodDark: '#23262D', brass: '#E2B454', steel: '#1F232A', leather: '#7A2936', sealBg: '#1D1F26', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smoothness: roleProfile.smoothness || 2.35,
        baseW: (podiumWidth + 0.14) * S,
        baseD: 0.64 * S,
        plinthH1: 0.055 * S,
        plinthH2: 0.045 * S,
        bodyW: podiumWidth * S,
        bodyD: 0.50 * S,
        bodyH: 0.92 * S,
        colW: 0.068 * S,
        colD: 0.056 * S,
        deskW: (podiumWidth + 0.10) * S,
        deskD: 0.58 * S,
        deskThick: 0.042 * S,
        deskMidY: 1.07 * S,
        deskTiltX: -0.20,
        drawerW: (podiumWidth - 0.18) * S,
        drawerH: 0.088 * S,
        drawerD: 0.36 * S,
        drawerY: 0.80 * S,
        drawerStroke: 0.24 * S,
        doorAreaH: 0.58 * S,
        doorBotY: 0.12 * S,
        doorThick: 0.026 * S,
        doorMaxDeg: 102,
        plaqueW: Math.min(0.28, podiumWidth * 0.38) * S,
        plaqueH: 0.28 * S,
        plaqueD: 0.018 * S,
        rMic: 0.015 * S,
        rFoot: 0.024 * S
    });

    const matWood = makeMat('mat_podium_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWoodDark = makeMat('mat_podium_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_podium_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_podium_steel', 'metal_hardware', { color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86 });
    const matLeather = makeMat('mat_podium_leather', 'cloth_accent', { color: pal.leather, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matFoam = makeMat('mat_podium_foam', 'cloth_accent', { color: '#2B3038', roughness: 0.88, metalness: 0.01, microKind: 'cloth' });
    const matGlow = makeMat('mat_podium_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_podium_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.sealBg;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.015;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.34);
        ctx.lineTo(w * 0.28, h * 0.38);
        ctx.lineTo(w * 0.28, h * 0.62);
        ctx.lineTo(w * 0.5, h * 0.58);
        ctx.lineTo(w * 0.72, h * 0.62);
        ctx.lineTo(w * 0.72, h * 0.38);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.022;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.34);
        ctx.lineTo(w * 0.5, h * 0.58);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.font = `bold ${Math.round(w * 0.095)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ACADEMY', w * 0.5, h * 0.74, w * 0.62);
    }, { size: 512, clipCircle: true, roughness: 0.36, metalness: 0.32 });

    const matNotesDecal = makeCanvasDecal('mat_podium_notes', (ctx, w, h) => {
        ctx.fillStyle = '#F7F0DF';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#CBBFA6';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2B2F38';
        ctx.font = `bold ${Math.round(w * 0.085)}px Georgia, serif`;
        ctx.textAlign = 'left';
        ctx.fillText('KEYNOTE ADDRESS', w * 0.10, h * 0.18, w * 0.80);
        ctx.fillStyle = pal.brass;
        ctx.fillRect(w * 0.10, h * 0.23, w * 0.80, 5);
        ctx.fillStyle = '#4B5260';
        for (let i = 0; i < 9; i++) {
            const lw = (i % 3 === 2 ? 0.58 : 0.78) * w;
            ctx.fillRect(w * 0.10, h * (0.31 + i * 0.068), lw, 5);
        }
    }, { size: 256, transparent: false, roughness: 0.86, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_podium_wood) matByName.mat_podium_wood.color.set(p.wood);
        if (matByName.mat_podium_wood_dark) matByName.mat_podium_wood_dark.color.set(p.woodDark);
        if (matByName.mat_podium_brass) matByName.mat_podium_brass.color.set(p.brass);
        if (matByName.mat_podium_steel) matByName.mat_podium_steel.color.set(p.steel);
        if (matByName.mat_podium_leather) matByName.mat_podium_leather.color.set(p.leather);
        if (matByName.mat_podium_glow) {
            matByName.mat_podium_glow.color.set(g);
            setDayEmissive(matByName.mat_podium_glow, g, 0.22);
            setNightEmissive(matByName.mat_podium_glow, g, 1.55);
        }
    });

    // 1. Stepped Plinth Base + Leveling Feet (non-overlapping stepped tiers)
    const plinthLow = markNamedPart(makeMesh('podium_plinth_lower', makeRoundedBox(L.baseW, L.plinthH1, L.baseD, 0.014 * S, 2, L.smoothness), matWoodDark));
    plinthLow.position.set(0, L.plinthH1 * 0.5 + 0.012 * S, 0);
    const plinthUp = makeMesh('podium_plinth_upper', makeRoundedBox(L.baseW - 0.056 * S, L.plinthH2, L.baseD - 0.056 * S, 0.012 * S, 2, L.smoothness), matWood);
    plinthUp.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 + 0.012 * S, 0);
    const plinthTrim = makeMesh('podium_plinth_brass_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.036 * S, 0.014 * S, L.baseD - 0.036 * S, 0.005 * S, 1, 2.5)), matBrass);
    plinthTrim.position.set(0, L.plinthH1 + 0.014 * S, 0);
    animGroup.add(plinthLow, plinthUp, plinthTrim);

    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.014 * S], [L.rFoot * 0.65, 0.022 * S], [0, 0.022 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`podium_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
            foot.position.set(sx * (L.baseW * 0.5 - 0.07 * S), 0, sz * (L.baseD * 0.5 - 0.07 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Main Pedestal Carcass with True Rear Recessed Cavity (-Z)
    const bodyBaseY = L.plinthH1 + L.plinthH2 + 0.010 * S;
    const bodyCenterY = bodyBaseY + L.bodyH * 0.5;
    const carcass = markNamedPart(makeMesh('podium_carcass', makeRecessedPanel(
        L.bodyW, L.bodyH, L.bodyD,
        0.048 * S, L.bodyD * 0.62, 0.012 * S, { upAxis: '-z' }
    ), matWood));
    carcass.position.set(0, bodyCenterY, 0);
    animGroup.add(carcass);

    // Front Wainscoting Recessed Panel (+Z)
    const frontPanelW = L.bodyW - L.colW * 2.1;
    const frontPanelH = L.bodyH - 0.14 * S;
    const frontPanel = markNamedPart(makeMesh('podium_front_wainscoting', makeRecessedPanel(
        frontPanelW, frontPanelH, 0.036 * S,
        0.036 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' }
    ), matWoodDark));
    frontPanel.position.set(0, bodyCenterY - 0.01 * S, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(frontPanel);

    // Front Corner Pilasters + Brass Capitals & Plinth Collars
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.bodyW * 0.5 - L.colW * 0.42);
        const pz = L.bodyD * 0.5 - L.colD * 0.25;
        const pilaster = markNamedPart(makeMesh(`podium_pilaster_${tag}`, makeRoundedBox(L.colW, L.bodyH - 0.02 * S, L.colD, 0.012 * S, 2, L.smoothness), matWood));
        pilaster.position.set(px, bodyCenterY, pz);
        const capTop = makeMesh(`podium_pilaster_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.016 * S, 0.030 * S, L.colD + 0.016 * S, 0.006 * S, 1, 2.5)), matBrass);
        capTop.position.set(px, bodyBaseY + L.bodyH - 0.026 * S, pz);
        const capBot = makeMesh(`podium_pilaster_base_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.016 * S, 0.032 * S, L.colD + 0.016 * S, 0.006 * S, 1, 2.5)), matBrass);
        capBot.position.set(px, bodyBaseY + 0.024 * S, pz);
        animGroup.add(pilaster, capTop, capBot);

        // Side recessed accent molding panels (+X / -X)
        const sidePanel = makeMesh(`podium_side_panel_${tag}`, makeRecessedPanel(
            0.028 * S, L.bodyH - 0.16 * S, L.bodyD - 0.14 * S,
            0.032 * S, 0.016 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }
        ), matWoodDark);
        sidePanel.position.set(sgn * (L.bodyW * 0.5 + 0.002 * S), bodyCenterY - 0.01 * S, -0.01 * S);
        animGroup.add(sidePanel);
    }

    // Front Academy Crest Plaque (mounted strictly IN FRONT of wainscoting via mountOnBounds)
    const plaqueGeo = makeLatheProfile([
        [0, 0], [L.plaqueW * 0.5, 0], [L.plaqueW * 0.5, L.plaqueD * 0.65],
        [L.plaqueW * 0.44, L.plaqueD], [0, L.plaqueD]
    ], 24);
    plaqueGeo.rotateX(Math.PI * 0.5);
    const plaqueFrame = markNamedPart(makeMesh('podium_front_plaque', bakeConvexEdgeHighlight(plaqueGeo), matBrass));
    mountOnBounds(plaqueFrame, frontPanel, '+z', 0.002 * S, [0, 0.08 * S, 0], animGroup);
    mountSurfaceDecal('podium_seal_decal', plaqueFrame, matSealDecal, [L.plaqueW * 0.84, L.plaqueH * 0.84], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    plaqueGeo.dispose();

    // Upper Front Crown Frieze + Localized Emissive Accent Strip
    const friezeY = bodyBaseY + L.bodyH + 0.016 * S;
    const crownFrieze = makeMesh('podium_crown_frieze', makeRoundedBox(L.bodyW + 0.055 * S, 0.056 * S, L.bodyD + 0.055 * S, 0.012 * S, 2, L.smoothness), matWoodDark);
    crownFrieze.position.set(0, friezeY, 0);
    const frontAccentStrip = makeMesh('podium_front_glow_strip', makeRoundedBox(frontPanelW * 0.68, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
    frontAccentStrip.position.set(0, friezeY, (L.bodyD + 0.055 * S) * 0.5 + 0.004 * S);
    animGroup.add(crownFrieze, frontAccentStrip);

    // 3. Interior Shelf + Audio Amp & Binders (visible from rear / open doors)
    const shelfY = bodyBaseY + 0.34 * S;
    const innerShelf = makeMesh('podium_interior_shelf', makeRoundedBox(L.bodyW - 0.11 * S, 0.024 * S, L.bodyD * 0.52, 0.005 * S, 1, 2.5), matWoodDark);
    innerShelf.position.set(0, shelfY, -L.bodyD * 0.14);
    const ampBox = makeMesh('podium_audio_amp', makeRoundedBox(0.24 * S, 0.068 * S, 0.18 * S, 0.008 * S, 2, 2.5), matSteel);
    ampBox.position.set(0.08 * S, shelfY + 0.046 * S, -L.bodyD * 0.16);
    const ampLed = makeMesh('podium_amp_led', makeRoundedBox(0.028 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlow, false);
    ampLed.position.set(0.15 * S, shelfY + 0.052 * S, -L.bodyD * 0.16 - 0.092 * S);
    const binderMesh = makeMesh('podium_ref_binder', makeRoundedBox(0.062 * S, 0.21 * S, 0.17 * S, 0.006 * S, 1, 2.5), matLeather);
    binderMesh.position.set(-0.14 * S, shelfY + 0.116 * S, -L.bodyD * 0.16);
    binderMesh.rotation.z = 0.04;
    animGroup.add(innerShelf, ampBox, ampLed, binderMesh);

    // Rear Lower Cable Louver Vent (-Z)
    const rearVent = makeMesh('podium_rear_vent', makeRecessedPanel(L.bodyW * 0.44, 0.052 * S, 0.018 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }), matSteel);
    rearVent.position.set(0, bodyBaseY + 0.056 * S, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(rearVent);

    // 4. Articulated Pull-Out Speaker Writing Drawer (prismatic_slide toward -Z)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_notes_pivot', animGroup, [0, L.drawerY, -L.bodyD * 0.5 + 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_notes_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('podium_drawer_box', makeRecessedPanel(
        L.drawerW, L.drawerH, L.drawerD,
        0.018 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }
    ), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFace = makeMesh('podium_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matWoodDark);
    drawerFace.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh('podium_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, -0.024 * S);
    drawerOff.add(drawerBox, drawerFace, drawerPull);

    // 5. Twin Outward-Swinging Rear Service Doors (-Z Face)
    const doorHalfSpan = (L.bodyW - 0.11 * S) * 0.5;
    const singleDoorW = doorHalfSpan - 0.006 * S;
    const doorCenterY = L.doorBotY + L.doorAreaH * 0.5;
    const doorOpenRad = openAmount * THREE.MathUtils.degToRad(L.doorMaxDeg);

    // Left speaker-side door (-X hinge, swings outward -Z via +Y rotation)
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-doorHalfSpan, doorCenterY, -L.bodyD * 0.5], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, L.doorMaxDeg] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, doorOpenRad, 0] });
    const doorLPanel = makeMesh('podium_door_l', makeRecessedPanel(singleDoorW, L.doorAreaH, L.doorThick, 0.024 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matWood);
    doorLPanel.position.set(singleDoorW * 0.5, 0, -L.doorThick * 0.5);
    const doorLKnob = makeMesh('podium_door_l_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
    doorLKnob.position.set(singleDoorW - 0.032 * S, 0.06 * S, -L.doorThick - 0.008 * S);
    doorLOff.add(doorLPanel, doorLKnob);

    // Right speaker-side door (+X hinge, swings outward -Z via -Y rotation)
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [doorHalfSpan, doorCenterY, -L.bodyD * 0.5], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-L.doorMaxDeg, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -doorOpenRad, 0] });
    const doorRPanel = makeMesh('podium_door_r', makeRecessedPanel(singleDoorW, L.doorAreaH, L.doorThick, 0.024 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matWood);
    doorRPanel.position.set(-singleDoorW * 0.5, 0, -L.doorThick * 0.5);
    const doorRKnob = makeMesh('podium_door_r_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
    doorRKnob.position.set(-singleDoorW + 0.032 * S, 0.06 * S, -L.doorThick - 0.008 * S);
    doorROff.add(doorRPanel, doorRKnob);

    // 6. Slanted Reading Desk Assembly (tilts lower toward -Z speaker)
    const deskGroup = makeGroup('podium_reading_desk_group');
    deskGroup.position.set(0, L.deskMidY, 0);
    deskGroup.rotation.x = L.deskTiltX;
    animGroup.add(deskGroup);

    const deskSlab = markNamedPart(makeMesh('podium_desk_slab', makeRoundedBox(L.deskW, L.deskThick, L.deskD, 0.014 * S, 2, L.smoothness), matWood));
    const deskBlotter = makeMesh('podium_desk_blotter', makeRoundedBox(L.deskW * 0.78, 0.008 * S, L.deskD * 0.68, 0.004 * S, 1, 2.6), matLeather);
    deskBlotter.position.set(0, L.deskThick * 0.5 + 0.003 * S, -0.02 * S);

    // Brass book/paper-stop lip at lower (-Z) speaker edge
    const paperStop = markNamedPart(makeMesh('podium_paper_stop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW * 0.88, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matBrass));
    paperStop.position.set(0, L.deskThick * 0.5 + 0.012 * S, -L.deskD * 0.5 + 0.022 * S);

    // Front & side low privacy gallery rails
    const frontRail = makeMesh('podium_front_rail', makeRoundedBox(L.deskW, 0.056 * S, 0.028 * S, 0.008 * S, 2, L.smoothness), matWoodDark);
    frontRail.position.set(0, L.deskThick * 0.5 + 0.024 * S, L.deskD * 0.5 - 0.016 * S);
    deskGroup.add(deskSlab, deskBlotter, paperStop, frontRail);

    for (const sgn of [-1, 1]) {
        const sideRail = makeMesh(`podium_side_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.044 * S, L.deskD - 0.04 * S, 0.007 * S, 1, L.smoothness), matWoodDark);
        sideRail.position.set(sgn * (L.deskW * 0.5 - 0.014 * S), L.deskThick * 0.5 + 0.018 * S, 0);
        deskGroup.add(sideRail);
    }

    // Speech notes sheet resting on the leather blotter (subtle artisan tilt)
    const notesSheet = makeMesh('podium_speech_notes', makeRoundedBox(0.22 * S, 0.006 * S, 0.28 * S, 0.002 * S, 1, 2.6), matWoodDark);
    notesSheet.position.set(-0.04 * S, L.deskThick * 0.5 + 0.009 * S, -0.02 * S);
    notesSheet.rotation.y = (rand() - 0.5) * 0.07;
    deskGroup.add(notesSheet);
    mountSurfaceDecal('podium_notes_decal', notesSheet, matNotesDecal, [0.205 * S, 0.265 * S], {
        face: '+y', surfaceOffset: 0.0035, conformToSurface: 'auto', parent: deskGroup
    });

    // 7. Optional Gooseneck Microphone (+X) & Brass Reading Lamp (-X)
    if (hasMicAndLamp) {
        const micX = L.deskW * 0.28;
        const micZ = L.deskD * 0.34;
        const micBaseY = L.deskThick * 0.5;
        const micFlangeGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.012 * S], [0.014 * S, 0.020 * S], [0, 0.020 * S]], 12);
        const micFlange = makeMesh('podium_mic_flange', micFlangeGeo, matBrass);
        micFlange.position.set(micX, micBaseY - 0.004 * S, micZ);
        deskGroup.add(micFlange);
        micFlangeGeo.dispose();

        const neckPts = [
            [micX, micBaseY + 0.012 * S, micZ],
            [micX + 0.015 * S, micBaseY + 0.14 * S, micZ + 0.01 * S],
            [micX - 0.02 * S, micBaseY + 0.27 * S, micZ - 0.06 * S],
            [micX - 0.08 * S, micBaseY + 0.31 * S, micZ - 0.16 * S]
        ];
        const micNeck = markNamedPart(makeMesh('podium_mic_gooseneck', makeTaperedTube(neckPts, [0.0075 * S, 0.0065 * S, 0.006 * S, 0.0055 * S], 14, 8), matSteel));
        deskGroup.add(micNeck);

        const micTip = neckPts[neckPts.length - 1];
        const micPivot = markNamedPart(mountPivotAtLocal('mic_head_pivot', deskGroup, micTip, {
            role: 'microphone_aim', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-35, 35], y: [-45, 45] }
        }));
        const micOff = makeOffsetGroup(micPivot, 'mic_head_offset', { rot: [0.35, 0.22, 0] });
        const micBodyGeo = makeLatheProfile([
            [0, -0.012 * S], [0.008 * S, -0.012 * S], [0.011 * S, 0.016 * S],
            [0.011 * S, 0.036 * S], [0, 0.036 * S]
        ], 10);
        micBodyGeo.rotateX(-Math.PI * 0.5);
        const micBody = makeMesh('podium_mic_body', micBodyGeo, matSteel);
        const micRing = makeMesh('podium_mic_led_ring', makeRoundedBox(0.022 * S, 0.022 * S, 0.008 * S, 0.005 * S, 1, 2.4), matGlow, false);
        micRing.position.set(0, 0, -0.016 * S);
        const foamGeo = makeLatheProfile([
            [0, 0], [L.rMic * 0.85, 0.004 * S], [L.rMic, 0.024 * S],
            [L.rMic * 0.88, 0.048 * S], [0, 0.056 * S]
        ], 12);
        foamGeo.rotateX(-Math.PI * 0.5);
        const micFoam = makeMesh('podium_mic_windscreen', foamGeo, matFoam);
        micFoam.position.set(0, 0, -0.026 * S);
        micOff.add(micBody, micRing, micFoam);
        micBodyGeo.dispose();
        foamGeo.dispose();

        // Brass Reading Lamp (-X side)
        const lampX = -L.deskW * 0.24;
        const lampZ = L.deskD * 0.34;
        const lampBase = makeMesh('podium_lamp_base', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.018 * S, 0.056 * S, 0.006 * S, 1, 2.5)), matBrass);
        lampBase.position.set(lampX, micBaseY + 0.006 * S, lampZ);
        deskGroup.add(lampBase);
        makeStrutBetween('podium_lamp_stem', [lampX, micBaseY + 0.010 * S, lampZ], [lampX, micBaseY + 0.145 * S, lampZ - 0.04 * S], 0.007 * S, matBrass, { parent: deskGroup, embed: 0.008 * S });
        const lampHood = markNamedPart(makeMesh('podium_lamp_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.028 * S, 0.052 * S, 0.009 * S, 2, 2.5)), matBrass));
        lampHood.position.set(lampX + 0.03 * S, micBaseY + 0.148 * S, lampZ - 0.058 * S);
        lampHood.rotation.x = 0.26;
        const lampBar = makeMesh('podium_lamp_led_bar', makeRoundedBox(0.148 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.4), matGlow, false);
        lampBar.position.set(lampX + 0.03 * S, micBaseY + 0.134 * S, lampZ - 0.062 * S);
        lampBar.rotation.x = 0.26;
        deskGroup.add(lampHood, lampBar);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', drawerOff, [0, L.drawerH * 0.5, L.drawerD * 0.45], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', deskGroup, [0, L.deskThick * 0.5 + 0.012 * S, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'tome', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, shelfY + 0.014 * S, -L.bodyD * 0.14], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinthLow, carcass], { name: 'col_podium_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(deskGroup, { name: 'col_podium_desk', type: 'box', parentNode: deskGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}