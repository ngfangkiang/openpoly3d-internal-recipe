// Asset: studio_mic_shockmount | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Studio condenser microphone shockmount with weighted plinth, articulated tilt yoke, elastic spider suspension, and optional pop filter.
// Rig: hinge_mechanism (lever_pivot tilt hinge) | Sockets: interior_socket, top_stack, slot_1

export const meta = {
    id: 'studio_mic_shockmount',
    name: 'Studio Microphone Shockmount',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['studio_equipment', 'articulated_tilt', 'microphone_cradle'],
    sceneTags: ['shockmount', 'microphone', 'studio', 'podcast', 'audio', 'creator', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_obsidian', options: ['studio_obsidian', 'champagne_brass', 'broadcast_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        pillarCount: { type: 'number', group: 'structure', default: 4, min: 4, max: 6, step: 2 },
        hasPopFilter: { type: 'boolean', group: 'structure', default: true },
        tiltAmount: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Broadcast Mount',
            values: { colorway: 'studio_obsidian', accentColor: '', scale: 1.0, pillarCount: 4, hasPopFilter: true, tiltAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact White Cradle',
            values: { colorway: 'broadcast_white', accentColor: '', scale: 0.85, pillarCount: 4, hasPopFilter: false, tiltAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Heavy 6-Pillar Brass Rig',
            values: { colorway: 'champagne_brass', accentColor: '', scale: 1.15, pillarCount: 6, hasPopFilter: true, tiltAmount: 0.25, nightMode: false }
        },
        night_or_state: {
            label: 'On-Air Night Session',
            values: { colorway: 'studio_obsidian', accentColor: '#FF3B6B', scale: 1.05, pillarCount: 6, hasPopFilter: true, tiltAmount: -0.25, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open 6-Pillar Tilt Rig',
            values: { colorway: 'champagne_brass', accentColor: '#00E5FF', scale: 0.95, pillarCount: 6, hasPopFilter: false, tiltAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['studio_condenser_mic', 'broadcast_boom_arm', 'studio_audio_interface', 'acoustic_foam_panel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_obsidian', 'champagne_brass', 'broadcast_white'], 'studio_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const rawPillars = clampInt(options.pillarCount, 4, 6, 4);
    const pillarCount = rawPillars >= 5 ? 6 : 4;
    const hasPopFilter = options.hasPopFilter !== undefined ? Boolean(options.hasPopFilter) : true;
    const tiltAmount = clamp(options.tiltAmount, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale: S, pillarCount, hasPopFilter, tiltAmount, nightMode });

    const PALETTES = {
        studio_obsidian: { body: '#2C313A', hardware: '#C4CDD6', rubber: '#1C1F24', cord: '#C93B4B', glow: '#FF3B6B' },
        champagne_brass: { body: '#3B3632', hardware: '#D4A24C', rubber: '#231F1D', cord: '#D9822B', glow: '#FF9E2C' },
        broadcast_white: { body: '#E6EBF0', hardware: '#9AA6B4', rubber: '#333942', cord: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        pillarCount,
        hasPopFilter,
        rBase: 0.118 * S,
        baseH: 0.032 * S,
        footH: 0.010 * S,
        stemZ: -0.072 * S,
        stemH: 0.068 * S,
        rStem: 0.016 * S,
        hingeY: 0.124 * S,
        cageLocalY: 0.108 * S,
        cageLocalZ: 0.114 * S,
        cageH: 0.116 * S,
        rOuter: 0.094 * S,
        rOuterTube: 0.0085 * S,
        rInner: 0.044 * S,
        rInnerTube: 0.0065 * S,
        innerH: 0.082 * S,
        rPillar: 0.0075 * S,
        rCord: 0.0034 * S,
        rPopHoop: 0.062 * S,
        tiltRad: tiltAmount * (35 * Math.PI / 180)
    });

    const matBody = makeMat('mat_sm_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.88,
        weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_sm_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_sm_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCord = makeMat('mat_sm_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matScreen = makeMat('mat_sm_screen', 'glass_clear', {
        color: '#1E232B', roughness: 0.42, metalness: 0.18,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sm_body) matByName.mat_sm_body.color.set(p.body);
        if (matByName.mat_sm_hardware) matByName.mat_sm_hardware.color.set(p.hardware);
        if (matByName.mat_sm_rubber) matByName.mat_sm_rubber.color.set(p.rubber);
        if (matByName.mat_sm_cord) matByName.mat_sm_cord.color.set(p.cord);
        if (matByName.mat_sm_glow) {
            matByName.mat_sm_glow.color.set(g);
            setDayEmissive(matByName.mat_sm_glow, g, 0.30);
            setNightEmissive(matByName.mat_sm_glow, g, 1.55);
        }
    });

    const baseGeo = makeLatheProfile([
        [0, L.footH * 0.6],
        [L.rBase * 0.96, L.footH * 0.6],
        [L.rBase, L.footH * 0.6 + 0.006 * S],
        [L.rBase, L.footH * 0.6 + L.baseH * 0.68],
        [L.rBase * 0.91, L.footH * 0.6 + L.baseH],
        [0, L.footH * 0.6 + L.baseH]
    ], 24);
    const basePlinth = markNamedPart(makeMesh('sm_base_plinth', baseGeo, matBody));
    animGroup.add(basePlinth);
    baseGeo.dispose();

    const baseTopY = L.footH * 0.6 + L.baseH;
    const trimRingGeo = new THREE.TorusGeometry(L.rBase * 0.90, 0.0045 * S, 8, 28);
    const trimRing = makeMesh('sm_base_trim_ring', trimRingGeo, matHardware);
    trimRing.rotation.x = Math.PI * 0.5;
    trimRing.position.set(0, baseTopY - 0.001 * S, 0);
    animGroup.add(trimRing);
    trimRingGeo.dispose();

    const footGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.020 * S, L.footH * 0.55], [0.017 * S, L.footH], [0, L.footH]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const foot = makeMesh(`sm_rubber_foot_${i + 1}`, footGeo, matRubber);
        foot.position.set(Math.cos(ang) * L.rBase * 0.72, 0, Math.sin(ang) * L.rBase * 0.72);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const padGeo = makeLatheProfile([
        [0, baseTopY - 0.001 * S],
        [L.rBase * 0.78, baseTopY - 0.001 * S],
        [L.rBase * 0.75, baseTopY + 0.004 * S],
        [0, baseTopY + 0.004 * S]
    ], 20);
    const basePad = makeMesh('sm_base_damping_pad', padGeo, matRubber);
    animGroup.add(basePad);
    padGeo.dispose();

    const badgeBezel = markNamedPart(makeMesh('sm_badge_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.5)), matHardware));
    mountOnBounds(badgeBezel, basePlinth, '+z', 0.005 * S, [0, -0.001 * S, 0], animGroup);
    const matBadge = makeCanvasDecal('mat_sm_badge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ISO-MOUNT 48V', w * 0.5, h * 0.52, w - 40);
    }, {
        width: 512, height: 140, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('sm_badge_face', badgeBezel, matBadge, [0.056 * S, 0.012 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ledBar = makeMesh('sm_status_led', makeRoundedBox(0.036 * S, 0.0055 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlow, false);
    ledBar.position.set(0, baseTopY + 0.003 * S, L.rBase * 0.82);
    animGroup.add(ledBar);

    const cableClip = markNamedPart(makeMesh('sm_rear_cable_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.4)), matRubber));
    cableClip.position.set(0, L.footH + 0.014 * S, -L.rBase + 0.004 * S);
    animGroup.add(cableClip);

    const stemGeo = makeLatheProfile([
        [0, baseTopY - 0.006 * S],
        [L.rStem * 1.45, baseTopY - 0.006 * S],
        [L.rStem * 1.35, baseTopY + 0.012 * S],
        [L.rStem, baseTopY + 0.018 * S],
        [L.rStem, baseTopY + L.stemH],
        [0, baseTopY + L.stemH]
    ], 14);
    const stemMesh = markNamedPart(makeMesh('sm_threaded_stem', stemGeo, matBody));
    stemMesh.position.set(0, 0, L.stemZ);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const nutGeo = makeLatheProfile([
        [0, 0], [L.rStem * 1.52, 0], [L.rStem * 1.62, 0.004 * S],
        [L.rStem * 1.62, 0.014 * S], [L.rStem * 1.52, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const lockNut = makeMesh('sm_stem_lock_nut', nutGeo, matHardware);
    lockNut.position.set(0, baseTopY + 0.020 * S, L.stemZ);
    animGroup.add(lockNut);
    nutGeo.dispose();

    const clevisBaseY = baseTopY + L.stemH - 0.004 * S;
    const clevisBase = makeMesh('sm_clevis_base', makeRoundedBox(0.048 * S, 0.018 * S, 0.034 * S, 0.005 * S, 2, 2.5), matBody);
    clevisBase.position.set(0, clevisBaseY, L.stemZ);
    animGroup.add(clevisBase);

    for (const sgn of [-1, 1]) {
        const ear = makeMesh(`sm_clevis_ear_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.011 * S, 0.036 * S, 0.030 * S, 0.004 * S, 2, 2.5), matBody);
        ear.position.set(sgn * 0.018 * S, L.hingeY - 0.005 * S, L.stemZ);
        animGroup.add(ear);
    }

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.stemZ], {
        role: 'tilt_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 35] }, defaultOpenRatio: (tiltAmount + 1) * 0.5
    }));
    const tiltOffset = makeOffsetGroup(leverPivot, 'shockmount_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    const knuckle = makeMesh('sm_hinge_knuckle', makeRoundedBox(0.022 * S, 0.030 * S, 0.032 * S, 0.006 * S, 2, 2.5), matHardware);
    tiltOffset.add(knuckle);

    const axleGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.056 * S, 10);
    const axleMesh = makeMesh('sm_hinge_axle', axleGeo, matHardware);
    axleMesh.rotation.z = Math.PI * 0.5;
    tiltOffset.add(axleMesh);
    axleGeo.dispose();

    const knobGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.016 * S, 0.005 * S], [0.016 * S, 0.015 * S], [0.012 * S, 0.019 * S], [0, 0.019 * S]
    ], 14);
    const thumbKnob = markNamedPart(makeMesh('sm_tilt_thumbscrew', knobGeo, matHardware));
    thumbKnob.rotation.z = -Math.PI * 0.5;
    thumbKnob.position.set(0.026 * S, 0, 0);
    tiltOffset.add(thumbKnob);
    knobGeo.dispose();

    const wingLever = makeMesh('sm_tilt_wing_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.016 * S, 0.044 * S, 0.004 * S, 2, 2.5)), matRubber);
    wingLever.position.set(0.044 * S, 0, 0.004 * S);
    const capNut = makeMesh('sm_hinge_cap_nut', new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 6), matHardware);
    capNut.rotation.z = Math.PI * 0.5;
    capNut.position.set(-0.028 * S, 0, 0);
    tiltOffset.add(wingLever, capNut);

    const cageBotY = L.cageLocalY - L.cageH * 0.5;
    const cageTopY = L.cageLocalY + L.cageH * 0.5;
    const rearRingZ = L.cageLocalZ - L.rOuter;

    makeStrutBetween('sm_cantilever_neck', [0, 0.006 * S, 0.006 * S], [0, cageBotY, rearRingZ + 0.006 * S], [0.012 * S, 0.010 * S], matBody, {
        parent: tiltOffset, embed: 0.010 * S, radialSeg: 10
    });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`sm_cantilever_gusset_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.012 * S, 0.008 * S, 0.008 * S], [sgn * 0.036 * S, cageBotY, rearRingZ + 0.014 * S], 0.006 * S, matHardware, {
            parent: tiltOffset, embed: 0.010 * S, radialSeg: 8
        });
    }

    const outerRingGeo = new THREE.TorusGeometry(L.rOuter, L.rOuterTube, 10, 28);
    const outerBotRing = markNamedPart(makeMesh('sm_outer_ring_bot', outerRingGeo, matBody));
    outerBotRing.rotation.x = Math.PI * 0.5;
    outerBotRing.position.set(0, cageBotY, L.cageLocalZ);
    const outerTopRing = markNamedPart(makeMesh('sm_outer_ring_top', outerRingGeo, matBody));
    outerTopRing.rotation.x = Math.PI * 0.5;
    outerTopRing.position.set(0, cageTopY, L.cageLocalZ);
    tiltOffset.add(outerBotRing, outerTopRing);
    outerRingGeo.dispose();

    const innerBotY = L.cageLocalY - L.innerH * 0.5;
    const innerTopY = L.cageLocalY + L.innerH * 0.5;
    const innerRingGeo = new THREE.TorusGeometry(L.rInner, L.rInnerTube, 8, 24);
    const innerBotRing = markNamedPart(makeMesh('sm_inner_cradle_bot', innerRingGeo, matBody));
    innerBotRing.rotation.x = Math.PI * 0.5;
    innerBotRing.position.set(0, innerBotY, L.cageLocalZ);
    const innerTopRing = markNamedPart(makeMesh('sm_inner_cradle_top', innerRingGeo, matBody));
    innerTopRing.rotation.x = Math.PI * 0.5;
    innerTopRing.position.set(0, innerTopY, L.cageLocalZ);
    tiltOffset.add(innerBotRing, innerTopRing);
    innerRingGeo.dispose();

    const micCollarGeo = makeLatheProfile([
        [0, 0], [L.rInner * 0.72, 0], [L.rInner * 0.78, 0.006 * S],
        [L.rInner * 0.78, 0.016 * S], [L.rInner * 0.62, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const micRetentionNut = markNamedPart(makeMesh('sm_mic_retention_nut', micCollarGeo, matHardware));
    micRetentionNut.position.set(0, innerBotY - 0.020 * S, L.cageLocalZ);
    tiltOffset.add(micRetentionNut);
    micCollarGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const cx = Math.cos(ang) * L.rInner;
        const cz = L.cageLocalZ + Math.sin(ang) * L.rInner;
        makeStrutBetween(`sm_inner_rib_${i + 1}`, [cx, innerBotY, cz], [cx, innerTopY, cz], 0.0055 * S, matBody, {
            parent: tiltOffset, embed: 0.006 * S, radialSeg: 8
        });
        const pad = makeMesh(`sm_inner_pad_${i + 1}`, makeRoundedBox(0.016 * S, L.innerH * 0.78, 0.008 * S, 0.003 * S, 1, 2.4), matRubber);
        pad.position.set(Math.cos(ang) * (L.rInner - 0.005 * S), L.cageLocalY, L.cageLocalZ + Math.sin(ang) * (L.rInner - 0.005 * S));
        pad.rotation.y = -ang + Math.PI * 0.5;
        tiltOffset.add(pad);
    }

    for (const sgn of [-1, 1]) {
        const clampPaddle = makeMesh(`sm_release_clamp_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.026 * S, 0.026 * S, 0.003 * S, 2, 2.5)), matHardware);
        clampPaddle.position.set(sgn * (L.rInner * 0.78), innerBotY - 0.010 * S, L.cageLocalZ - L.rInner * 0.78);
        clampPaddle.rotation.y = sgn * 0.35;
        tiltOffset.add(clampPaddle);
    }

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.5));
    const deltaAng = Math.PI / pillarCount;
    for (let i = 0; i < pillarCount; i++) {
        const ang = (i + 0.5) * (Math.PI * 2 / pillarCount);
        const px = Math.cos(ang) * L.rOuter;
        const pz = L.cageLocalZ + Math.sin(ang) * L.rOuter;

        makeStrutBetween(`sm_cage_pillar_${i + 1}`, [px, cageBotY, pz], [px, cageTopY, pz], L.rPillar, matBody, {
            parent: tiltOffset, embed: 0.008 * S, radialSeg: 8
        });

        const lugTop = makeMesh(`sm_pillar_lug_top_${i + 1}`, lugGeo, matHardware);
        lugTop.position.set(px, cageTopY, pz);
        lugTop.rotation.y = -ang;
        const lugBot = makeMesh(`sm_pillar_lug_bot_${i + 1}`, lugGeo, matHardware);
        lugBot.position.set(px, cageBotY, pz);
        lugBot.rotation.y = -ang;
        tiltOffset.add(lugTop, lugBot);

        const angA = ang + deltaAng * 0.72;
        const angB = ang - deltaAng * 0.72;
        const midR = (L.rOuter + L.rInner) * 0.52;

        const cordGeoA = makeTaperedTube([
            [px, cageTopY, pz],
            [Math.cos(ang + deltaAng * 0.36) * midR, L.cageLocalY + 0.006 * S, L.cageLocalZ + Math.sin(ang + deltaAng * 0.36) * midR],
            [Math.cos(angA) * L.rInner, innerBotY, L.cageLocalZ + Math.sin(angA) * L.rInner]
        ], L.rCord, 10, 6);
        const cordMeshA = makeMesh(`sm_elastic_cord_a_${i + 1}`, cordGeoA, matCord);

        const cordGeoB = makeTaperedTube([
            [px, cageBotY, pz],
            [Math.cos(ang - deltaAng * 0.36) * midR, L.cageLocalY - 0.006 * S, L.cageLocalZ + Math.sin(ang - deltaAng * 0.36) * midR],
            [Math.cos(angB) * L.rInner, innerTopY, L.cageLocalZ + Math.sin(angB) * L.rInner]
        ], L.rCord, 10, 6);
        const cordMeshB = makeMesh(`sm_elastic_cord_b_${i + 1}`, cordGeoB, matCord);

        tiltOffset.add(cordMeshA, cordMeshB);
        cordGeoA.dispose();
        cordGeoB.dispose();
    }
    lugGeo.dispose();

    if (hasPopFilter) {
        const clampAng = 0.28 * Math.PI;
        const cX = Math.cos(clampAng) * L.rOuter;
        const cZ = L.cageLocalZ + Math.sin(clampAng) * L.rOuter;
        const popClamp = makeMesh('sm_pop_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.020 * S, 0.024 * S, 0.005 * S, 2, 2.5)), matHardware);
        popClamp.position.set(cX, cageBotY, cZ);
        popClamp.rotation.y = -clampAng;
        tiltOffset.add(popClamp);

        const popCenterZ = L.cageLocalZ + L.rOuter + 0.068 * S;
        const popCenterY = L.cageLocalY + 0.020 * S;
        const neckGeo = makeTaperedTube([
            [cX, cageBotY, cZ],
            [cX + 0.024 * S, cageBotY - 0.006 * S, cZ + 0.036 * S],
            [0.056 * S, L.cageLocalY - 0.028 * S, popCenterZ - 0.012 * S],
            [0.028 * S, popCenterY - L.rPopHoop * 0.82, popCenterZ - 0.004 * S],
            [0, popCenterY - L.rPopHoop + 0.004 * S, popCenterZ]
        ], 0.0055 * S, 16, 8);
        const neckMesh = markNamedPart(makeMesh('sm_pop_gooseneck', neckGeo, matRubber));
        tiltOffset.add(neckMesh);
        neckGeo.dispose();

        const hoopGeo = new THREE.TorusGeometry(L.rPopHoop, 0.0055 * S, 8, 24);
        const hoopMesh = markNamedPart(makeMesh('sm_pop_filter_hoop', hoopGeo, matBody));
        hoopMesh.position.set(0, popCenterY, popCenterZ);
        tiltOffset.add(hoopMesh);
        hoopGeo.dispose();

        const screenGeo = new THREE.CylinderGeometry(L.rPopHoop - 0.003 * S, L.rPopHoop - 0.003 * S, 0.003 * S, 20);
        const screenMesh = makeMesh('sm_pop_filter_screen', screenGeo, matScreen, false);
        screenMesh.rotation.x = Math.PI * 0.5;
        screenMesh.position.set(0, popCenterY, popCenterZ);
        tiltOffset.add(screenMesh);
        screenGeo.dispose();
    }

    addSocket('interior_socket', tiltOffset, [0, L.cageLocalY, L.cageLocalZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tool']
    });
    addSocket('top_stack', tiltOffset, [0, cageTopY + L.rOuterTube, L.cageLocalZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', animGroup, [0, L.footH + 0.014 * S, -L.rBase - 0.010 * S], [0, Math.PI, 0], {
        accepts: ['pipe_port', 'prop_small']
    });

    addAutoCollider(basePlinth, { name: 'col_sm_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(tiltOffset, { name: 'col_sm_cage', type: 'box', parentNode: tiltOffset, layer: 'prop' });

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