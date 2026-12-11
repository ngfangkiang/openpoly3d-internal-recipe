// Asset: furry_microphone_deadcat | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Pro-Audio Showcase: Shotgun Microphone with Layered Furry Deadcat Windscreen, Lyre Shock Mount & Studio Plinth
export const meta = {
    id: 'furry_microphone_deadcat',
    name: 'Furry Microphone Deadcat',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'audio_equipment', 'studio_mic'],
    sceneTags: ['microphone', 'deadcat', 'audio', 'podcast', 'creator', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_charcoal', options: ['studio_charcoal', 'arctic_silver', 'broadcast_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deadcatLength: { type: 'number', group: 'proportion', default: 0.68, min: 0.52, max: 0.86, step: 0.06 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasCoiledCable: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Charcoal Pro', values: { colorway: 'studio_charcoal', accentColor: '', deadcatLength: 0.68, hasPedestal: true, hasCoiledCable: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Vlog Tripod', values: { colorway: 'arctic_silver', accentColor: '', deadcatLength: 0.52, hasPedestal: false, hasCoiledCable: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Broadcast Boom Max', values: { colorway: 'broadcast_amber', accentColor: '', deadcatLength: 0.86, hasPedestal: true, hasCoiledCable: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'On-Air Night Studio', values: { colorway: 'studio_charcoal', accentColor: '#00E5FF', deadcatLength: 0.74, hasPedestal: true, hasCoiledCable: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Desk Stand', values: { colorway: 'arctic_silver', accentColor: '#FF9E2C', deadcatLength: 0.62, hasPedestal: false, hasCoiledCable: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['studio_monitor_headphones', 'podcast_audio_interface', 'compact_vlog_camera', 'led_key_light_panel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_charcoal', 'arctic_silver', 'broadcast_amber'], 'studio_charcoal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deadcatLength = clamp(options.deadcatLength, 0.52, 0.86, 0.68);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasCoiledCable = options.hasCoiledCable !== undefined ? Boolean(options.hasCoiledCable) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, deadcatLength, hasPedestal, hasCoiledCable, nightMode, scale: S });

    const PALETTES = {
        studio_charcoal: { fur: '#555B66', furTip: '#B8C1CE', body: '#B4BECA', rubber: '#262B34', brass: '#D4A24C', plinth: '#20252E', glow: '#FF3B5C' },
        arctic_silver: { fur: '#CED7E2', furTip: '#F3F7FB', body: '#D4DCE6', rubber: '#323A46', brass: '#C8A65E', plinth: '#28303C', glow: '#00E5FF' },
        broadcast_amber: { fur: '#6B5E52', furTip: '#CDBDA8', body: '#4A525E', rubber: '#2A2420', brass: '#D8A248', plinth: '#26201C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_charcoal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH: 0.14 * S,
        plinthD: 0.58 * S,
        gripH: 0.34 * S,
        rGrip: 0.056 * S,
        rBarrel: 0.058 * S,
        barrelLen: 0.42 * S,
        furLen: deadcatLength * S,
        rFurCore: 0.142 * S,
        micCenterY: 0.215 * S,
        hasPedestal: hasPedestal ? 1 : 0,
        hasCoiledCable: hasCoiledCable ? 1 : 0
    });

    const matFur = makeMat('mat_deadcat_fur', 'cloth_accent', {
        color: pal.fur, roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold', normalScale: 0.85, aoMode: 'warm'
    });
    const matFurTip = makeMat('mat_deadcat_fur_tip', 'primary_surface', {
        color: pal.furTip, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', normalScale: 0.75, aoMode: 'warm'
    });
    const matBody = makeMat('mat_mic_anodized', 'metal_hardware', {
        color: pal.body, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', normalScale: 0.35
    });
    const matRubber = makeMat('mat_mic_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.04, microKind: 'knurled_grip', normalScale: 0.55
    });
    const matBrass = makeMat('mat_mic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_showcase_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.78, metalness: 0.05, microKind: 'rubber', normalScale: 0.40
    });
    const matGlass = makeMat('mat_led_lens', 'glass_clear', {
        color: '#CFE8F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matGlow = makeMat('mat_rec_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_charcoal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_deadcat_fur) matByName.mat_deadcat_fur.color.set(p.fur);
        if (matByName.mat_deadcat_fur_tip) matByName.mat_deadcat_fur_tip.color.set(p.furTip);
        if (matByName.mat_mic_anodized) matByName.mat_mic_anodized.color.set(p.body);
        if (matByName.mat_mic_rubber) matByName.mat_mic_rubber.color.set(p.rubber);
        if (matByName.mat_mic_brass) matByName.mat_mic_brass.color.set(p.brass);
        if (matByName.mat_showcase_plinth) matByName.mat_showcase_plinth.color.set(p.plinth);
        if (matByName.mat_rec_glow) {
            matByName.mat_rec_glow.color.set(g);
            setDayEmissive(matByName.mat_rec_glow, g, 0.38);
            setNightEmissive(matByName.mat_rec_glow, g, 1.55);
        }
    });

    let gripBotY = 0.082 * S;
    let cableDestPos = [-0.075 * S, 0.135 * S, -0.03 * S];

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness), matPlinth));
        plinth.position.set(0, 0.018 * S + L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.10 * S, 0.026 * S, 0.10 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * L.plinthW * 0.39, 0.013 * S, sz * L.plinthD * 0.37);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthTopY = 0.018 * S + L.plinthH;
        const rimGeo = makeLatheProfile([
            [0, 0], [0.165 * S, 0], [0.172 * S, 0.010 * S], [0.158 * S, 0.022 * S], [0, 0.022 * S]
        ], lodSeg(24, 14));
        const plinthRim = makeMesh('showcase_plinth_mount_rim', rimGeo, matBody);
        plinthRim.position.set(0, plinthTopY - 0.004 * S, 0);
        animGroup.add(plinthRim);

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.36 * S, 0.102 * S, 0.044 * S, 0.012 * S, 2, 2.55), matBody));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_mic_spec_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('DEADCAT PRO MK-II', 32, 62, w - 64);
            ctx2d.fillStyle = '#9AA6B8';
            ctx2d.font = '600 22px monospace';
            ctx2d.fillText('48V SUPER-CARDIOID  -10dB', 32, 102, w - 64);
            for (let i = 0; i < 14; i++) {
                ctx2d.fillStyle = i < 10 ? '#3FB950' : (i < 12 ? '#FF9E2C' : glowHex);
                ctx2d.fillRect(32 + i * 31, 118, 22, 20);
            }
        }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.074 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const jackBossGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.032 * S, 0.024 * S], [0.024 * S, 0.030 * S], [0, 0.030 * S]
        ], lodSeg(14, 10));
        const jackBoss = makeMesh('plinth_input_jack', jackBossGeo, matBrass);
        jackBoss.position.set(-0.22 * S, plinthTopY - 0.005 * S, -0.14 * S);
        animGroup.add(jackBoss);

        gripBotY = plinthTopY + 0.010 * S;
        cableDestPos = [-0.22 * S, plinthTopY + 0.022 * S, -0.14 * S];
    } else {
        const hubGeo = makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.092 * S, 0.026 * S], [0.074 * S, 0.048 * S], [0, 0.048 * S]
        ], lodSeg(20, 12));
        const deskHub = markNamedPart(makeMesh('desk_tripod_hub', hubGeo, matBody));
        deskHub.position.set(0, 0.056 * S, 0);
        animGroup.add(deskHub);

        const rFoot = 0.020 * S;
        const footBallGeo = new THREE.SphereGeometry(rFoot, lodSeg(12, 8), lodSeg(8, 6));
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
            const fx = Math.cos(ang) * 0.24 * S;
            const fz = Math.sin(ang) * 0.24 * S;
            const hx = Math.cos(ang) * 0.058 * S;
            const hz = Math.sin(ang) * 0.058 * S;
            makeStrutBetween(`desk_tripod_leg_${i + 1}`, [hx, 0.074 * S, hz], [fx, rFoot, fz], [0.020 * S, 0.015 * S], matRubber, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
            const fMesh = makeMesh(`desk_tripod_foot_${i + 1}`, footBallGeo, matBrass);
            fMesh.position.set(fx, rFoot, fz);
            animGroup.add(fMesh);
        }
        footBallGeo.dispose();
        gripBotY = 0.092 * S;
        cableDestPos = [-0.062 * S, gripBotY + 0.05 * S, -0.02 * S];
    }

    const gripProfile = [
        [0, 0],
        [L.rGrip * 1.16, 0],
        [L.rGrip * 1.18, 0.028 * S],
        [L.rGrip * 0.96, 0.055 * S],
        [L.rGrip * 1.04, L.gripH * 0.45],
        [L.rGrip * 0.92, L.gripH * 0.84],
        [L.rGrip * 1.10, L.gripH],
        [0, L.gripH]
    ];
    const pistolGrip = markNamedPart(makeMesh('mic_pistol_grip', makeLatheProfile(gripProfile, lodSeg(22, 14)), matRubber));
    pistolGrip.position.set(0, gripBotY, 0);
    animGroup.add(pistolGrip);

    for (let i = 0; i < 3; i++) {
        const ringGeo = new THREE.TorusGeometry(L.rGrip * 1.02, 0.008 * S, 6, lodSeg(20, 12));
        const ring = makeMesh(`grip_ergo_ring_${i + 1}`, ringGeo, matBody);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, gripBotY + (0.095 + i * 0.078) * S, 0);
        animGroup.add(ring);
        ringGeo.dispose();
    }

    const gripTopY = gripBotY + L.gripH;
    const coldShoeNutGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.092 * S, 0.026 * S], [0.084 * S, 0.036 * S], [0.052 * S, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(20, 12));
    const coldShoeNut = markNamedPart(makeMesh('coldshoe_lock_wheel', coldShoeNutGeo, matBrass));
    coldShoeNut.position.set(0, gripTopY - 0.006 * S, 0);
    animGroup.add(coldShoeNut);

    const mountY = gripTopY + 0.064 * S;
    const yokeBase = makeMesh('tilt_yoke_base', makeRoundedBox(0.092 * S, 0.068 * S, 0.084 * S, 0.014 * S, 2, 2.4), matRubber);
    yokeBase.position.set(0, gripTopY + 0.048 * S, 0);
    animGroup.add(yokeBase);

    const micTiltPivot = markNamedPart(mountPivotAtLocal('mic_tilt_pivot', animGroup, [0, mountY, 0], {
        role: 'hinge_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    const micTiltOffset = makeOffsetGroup(micTiltPivot, 'mic_tilt_offset', { rot: [-0.07, 0, 0], pos: [0, 0, 0] });

    const thumbGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.018 * S], [0.032 * S, 0.028 * S], [0, 0.028 * S]
    ], lodSeg(16, 10));
    for (const sx of [-1, 1]) {
        const knob = makeMesh(`tilt_thumbwheel_${sx > 0 ? 'l' : 'r'}`, thumbGeo, matBrass);
        knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        knob.position.set(sx * 0.044 * S, 0, 0);
        micTiltOffset.add(knob);
    }
    thumbGeo.dispose();

    const shockRail = markNamedPart(makeMesh('shockmount_rail_spine', makeRoundedBox(0.076 * S, 0.042 * S, 0.34 * S, 0.012 * S, 2, 2.5), matRubber));
    shockRail.position.set(0, 0.036 * S, -0.02 * S);
    micTiltOffset.add(shockRail);

    const lyreZs = [-0.125 * S, 0.085 * S];
    for (const [idx, lz] of lyreZs.entries()) {
        const tag = idx === 0 ? 'rear' : 'front';
        const clampCollar = makeMesh(`shockmount_clamp_${tag}`, makeRoundedBox(0.132 * S, 0.132 * S, 0.048 * S, 0.026 * S, 2, 2.5), matRubber);
        clampCollar.position.set(0, L.micCenterY, lz);
        micTiltOffset.add(clampCollar);

        const clampScrew = makeMesh(`shockmount_clamp_bolt_${tag}`, new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.146 * S, 8), matBrass);
        clampScrew.rotation.z = Math.PI * 0.5;
        clampScrew.position.set(0, L.micCenterY - 0.056 * S, lz);
        micTiltOffset.add(clampScrew);

        for (const sx of [-1, 1]) {
            const lyrePts = [
                [sx * 0.026 * S, 0.046 * S, lz],
                [sx * 0.098 * S, 0.068 * S, lz],
                [sx * 0.124 * S, 0.132 * S, lz],
                [sx * 0.092 * S, L.micCenterY - 0.044 * S, lz],
                [sx * 0.044 * S, L.micCenterY - 0.048 * S, lz]
            ];
            const lyreGeo = makeTaperedTube(lyrePts, [0.014 * S, 0.012 * S, 0.011 * S, 0.012 * S, 0.014 * S], lodSeg(14, 10), 6, {
                profile: 'strap', aspect: 0.42, widthHint: [0, 0, 1]
            });
            const lyreMesh = makeMesh(`shockmount_lyre_${tag}_${sx > 0 ? 'l' : 'r'}`, lyreGeo, matRubber);
            micTiltOffset.add(lyreMesh);
        }
    }

    const zBarrelRear = -0.34 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.78, 0],
        [L.rBarrel * 0.94, 0.016 * S],
        [L.rBarrel * 0.94, 0.08 * S],
        [L.rBarrel * 1.04, 0.10 * S],
        [L.rBarrel * 1.04, L.barrelLen * 0.85],
        [L.rBarrel * 0.96, L.barrelLen],
        [0, L.barrelLen]
    ], lodSeg(24, 14));
    const micBarrel = markNamedPart(makeMesh('mic_shotgun_barrel', barrelGeo, matBody));
    micBarrel.rotation.x = Math.PI * 0.5;
    micBarrel.position.set(0, L.micCenterY, zBarrelRear);
    micTiltOffset.add(micBarrel);

    for (const sx of [-1, 1]) {
        const vent = makeMesh(`mic_barrel_vent_${sx > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.022 * S, 0.044 * S, 0.14 * S, 0.008 * S, 0.012 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matRubber);
        vent.position.set(sx * (L.rBarrel * 0.96), L.micCenterY, -0.18 * S);
        micTiltOffset.add(vent);
    }

    const xlrHousing = makeMesh('mic_xlr_rear_collar', makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.018 * S], [0.046 * S, 0.048 * S], [0, 0.048 * S]
    ], lodSeg(18, 12)), matRubber);
    xlrHousing.rotation.x = -Math.PI * 0.5;
    xlrHousing.position.set(0, L.micCenterY, zBarrelRear + 0.012 * S);
    micTiltOffset.add(xlrHousing);

    const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.026 * S, 6);
    for (let i = 0; i < 3; i++) {
        const pAng = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
        const pin = makeMesh(`mic_xlr_pin_${i + 1}`, pinGeo, matBrass);
        pin.rotation.x = Math.PI * 0.5;
        pin.position.set(Math.cos(pAng) * 0.018 * S, L.micCenterY + Math.sin(pAng) * 0.018 * S, zBarrelRear - 0.036 * S);
        micTiltOffset.add(pin);
    }
    pinGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', micTiltOffset, [0, L.micCenterY, zBarrelRear + 0.056 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const recRingGeo = new THREE.TorusGeometry(L.rBarrel * 0.99, 0.009 * S, 8, lodSeg(24, 14));
    corePivot.add(makeMesh('mic_rec_led_ring', recRingGeo, matGlow, false));
    recRingGeo.dispose();

    const ledBezelGeo = new THREE.TorusGeometry(L.rBarrel * 1.03, 0.012 * S, 8, lodSeg(24, 14));
    const ledLens = makeMesh('mic_rec_led_lens', ledBezelGeo, matGlass, false);
    ledLens.position.set(0, L.micCenterY, zBarrelRear + 0.056 * S);
    micTiltOffset.add(ledLens);
    ledBezelGeo.dispose();

    const switchPlate = makeMesh('mic_pad_switch_bezel', makeRoundedBox(0.044 * S, 0.020 * S, 0.092 * S, 0.006 * S, 2, 2.4), matRubber);
    switchPlate.position.set(0, L.micCenterY + L.rBarrel * 0.98, -0.22 * S);
    micTiltOffset.add(switchPlate);
    const switchToggle = makeMesh('mic_lowcut_switch', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.026 * S, 0.004 * S, 2, 2.2)), matBrass);
    switchToggle.position.set(0, L.micCenterY + L.rBarrel * 1.08, -0.205 * S);
    micTiltOffset.add(switchToggle);

    const zCinchStart = 0.015 * S;
    const cinchGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.12, 0],
        [L.rBarrel * 1.24, 0.018 * S],
        [L.rBarrel * 1.48, 0.055 * S],
        [L.rFurCore * 0.92, 0.092 * S],
        [0, 0.092 * S]
    ], lodSeg(22, 14));
    const cinchCollar = markNamedPart(makeMesh('deadcat_cinch_collar', cinchGeo, matRubber));
    cinchCollar.rotation.x = Math.PI * 0.5;
    cinchCollar.position.set(0, L.micCenterY, zCinchStart);
    micTiltOffset.add(cinchCollar);

    const cinchToggle = makeMesh('deadcat_cinch_toggle', makeRoundedBox(0.026 * S, 0.026 * S, 0.036 * S, 0.008 * S, 2, 2.3), matBrass);
    cinchToggle.position.set(0, L.micCenterY - L.rBarrel * 1.26, zCinchStart + 0.025 * S);
    micTiltOffset.add(cinchToggle);

    const zFurStart = zCinchStart + 0.068 * S;
    const zFurCenter = zFurStart + L.furLen * 0.48;
    const furScaleZ = (L.furLen * 0.52) / L.rFurCore;
    const furCoreGeo = makeSmoothBlob(L.rFurCore, {
        wSeg: lodSeg(22, 14), hSeg: lodSeg(16, 10), amp: 0.11, freq: 4.8, scaleX: 1.0, scaleY: 1.0, scaleZ: furScaleZ, seed: 42
    });
    const furCore = markNamedPart(makeMesh('deadcat_fur_core', furCoreGeo, matFur));
    furCore.position.set(0, L.micCenterY, zFurCenter);
    micTiltOffset.add(furCore);

    const ringCount = Math.max(4, Math.min(6, Math.round(deadcatLength / 0.135)));
    const tuftsPerRing = 7;
    let tuftIdx = 0;
    for (let r = 0; r < ringCount; r++) {
        const u = (r + 0.5) / ringCount;
        const zRing = zFurStart + u * (L.furLen * 0.88);
        const bulge = Math.sin(Math.PI * (0.14 + u * 0.78));
        const rRing = L.rFurCore * (0.76 + 0.24 * bulge);
        const phase = r * 0.48;
        for (let k = 0; k < tuftsPerRing; k++) {
            tuftIdx++;
            const ang = phase + (k / tuftsPerRing) * Math.PI * 2 + (rand() - 0.5) * 0.18;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const tLen = (0.088 + rand() * 0.032) * S;
            const sweepZ = (u > 0.65 ? 0.042 : -0.022) * S + (rand() - 0.5) * 0.018 * S;
            const droopY = -0.018 * S;
            const p0 = [ca * (rRing * 0.78), L.micCenterY + sa * (rRing * 0.78), zRing];
            const p1 = [ca * (rRing + tLen * 0.48), L.micCenterY + sa * (rRing + tLen * 0.48) + droopY * 0.4, zRing + sweepZ * 0.55];
            const p2 = [ca * (rRing + tLen), L.micCenterY + sa * (rRing + tLen) + droopY, zRing + sweepZ];
            const tuftGeo = makeTaperedTube([p0, p1, p2], [0.044 * S, 0.030 * S, 0.008 * S], 4, 5, { profile: 'blade_lock', aspect: 0.72 });
            const tuftMat = (tuftIdx % 3 === 0) ? matFurTip : matFur;
            const tuftMesh = makeMesh(`deadcat_tuft_${tuftIdx}`, tuftGeo, tuftMat);
            micTiltOffset.add(tuftMesh);
        }
    }

    const zTipBase = zFurStart + L.furLen * 0.90;
    for (let c = 0; c < 6; c++) {
        tuftIdx++;
        const ang = (c / 6) * Math.PI * 2 + 0.22;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const rCap = L.rFurCore * 0.42;
        const tLen = (0.078 + rand() * 0.022) * S;
        const p0 = [ca * rCap * 0.65, L.micCenterY + sa * rCap * 0.65, zTipBase - 0.02 * S];
        const p1 = [ca * (rCap + tLen * 0.36), L.micCenterY + sa * (rCap + tLen * 0.36), zTipBase + tLen * 0.55];
        const p2 = [ca * (rCap + tLen * 0.62), L.micCenterY + sa * (rCap + tLen * 0.62) - 0.010 * S, zTipBase + tLen * 1.02];
        const capTuftGeo = makeTaperedTube([p0, p1, p2], [0.040 * S, 0.026 * S, 0.008 * S], 4, 5, { profile: 'blade_lock', aspect: 0.72 });
        const capMesh = makeMesh(`deadcat_nose_tuft_${c + 1}`, capTuftGeo, c % 2 === 0 ? matFurTip : matFur);
        micTiltOffset.add(capMesh);
    }

    if (hasCoiledCable) {
        const plugGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.026 * S, 0.044 * S], [0.018 * S, 0.060 * S], [0, 0.060 * S]
        ], lodSeg(14, 10));
        const rearPlug = makeMesh('trs_rear_plug', plugGeo, matBrass);
        rearPlug.rotation.x = -Math.PI * 0.5;
        rearPlug.position.set(0, L.micCenterY, zBarrelRear - 0.032 * S);
        micTiltOffset.add(rearPlug);

        const startW = [0, mountY + L.micCenterY - 0.025 * S, zBarrelRear - 0.088 * S];
        const cablePts = [];
        const samples = 28;
        for (let i = 0; i <= samples; i++) {
            const t = i / samples;
            const bx = THREE.MathUtils.lerp(startW[0], cableDestPos[0], t) - Math.sin(t * Math.PI) * 0.14 * S;
            const by = THREE.MathUtils.lerp(startW[1], cableDestPos[1], t) - Math.sin(t * Math.PI) * 0.06 * S;
            const bz = THREE.MathUtils.lerp(startW[2], cableDestPos[2], t) - Math.sin(t * Math.PI) * 0.07 * S;
            const coilEnv = Math.sin(t * Math.PI);
            const coilAng = t * Math.PI * 12;
            const coilR = 0.022 * S * coilEnv;
            cablePts.push([bx + Math.cos(coilAng) * coilR, by, bz + Math.sin(coilAng) * coilR]);
        }
        const cableGeo = makeTaperedTube(cablePts, 0.011 * S, lodSeg(42, 26), 6);
        const cableMesh = markNamedPart(makeMesh('trs_coiled_cable', cableGeo, matRubber));
        animGroup.add(cableMesh);
    }

    const labelY = mountY + L.micCenterY + L.rFurCore + 0.16 * S;
    addSocket('label_anchor', animGroup, [0, labelY, zFurCenter * 0.5], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_deadcat_mic_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}