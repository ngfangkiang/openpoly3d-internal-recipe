// Asset: ringing_bell_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Style: vinyl_chibi SaaS 3D UI Icon
export const meta = {
    id: 'ringing_bell_icon',
    name: 'Ringing Notification Bell Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'notification_bell', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'bell', 'notification', 'alert', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_alert', options: ['golden_alert', 'saas_cobalt', 'mint_glass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringTiltDeg: { type: 'number', group: 'proportion', default: 14, min: 0, max: 24, step: 4 },
        hasSoundWaves: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Alert Bell', values: { colorway: 'golden_alert', accentColor: '', ringTiltDeg: 14, hasSoundWaves: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Floating Bell', values: { colorway: 'mint_glass', accentColor: '', ringTiltDeg: 0, hasSoundWaves: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Alert Trophy', values: { colorway: 'golden_alert', accentColor: '#FF3B6B', ringTiltDeg: 20, hasSoundWaves: true, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Cobalt Ping', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', ringTiltDeg: 16, hasSoundWaves: true, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Floating Cobalt Ring', values: { colorway: 'saas_cobalt', accentColor: '#FF9E2C', ringTiltDeg: 8, hasSoundWaves: true, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['notification_badge_icon', 'mail_envelope_icon', 'alarm_clock_icon', 'speaker_volume_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_alert', 'saas_cobalt', 'mint_glass'], 'golden_alert');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringTiltDeg = clamp(options.ringTiltDeg, 0, 24, 14);
    const hasSoundWaves = options.hasSoundWaves !== undefined ? Boolean(options.hasSoundWaves) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ringTiltDeg, hasSoundWaves, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        golden_alert: { body: '#E8AE38', trim: '#F4E6C8', plinth: '#252A34', glow: '#FF3B6B', glass: '#D8F0FF' },
        saas_cobalt: { body: '#3A7CE8', trim: '#DCE6F2', plinth: '#1F2530', glow: '#00E5FF', glass: '#CFEFFF' },
        mint_glass: { body: '#3FB97B', trim: '#E6F4EE', plinth: '#222E34', glow: '#FF9E2C', glass: '#D9FAEE' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_alert;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const bellH = 0.54 * S;
    const plinthH = hasPedestal ? 0.14 * S : 0;
    const bellPivotY = hasPedestal ? plinthH + 0.78 * S : 0.24 * S;
    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH,
        plinthD: 0.56 * S,
        bellH,
        bellPivotY,
        rBellDome: 0.185 * S,
        rBellRim: 0.275 * S,
        rClapper: 0.068 * S,
        rLoop: 0.058 * S,
        rBadge: 0.115 * S,
        badgeThick: 0.068 * S,
        badgeX: 0.225 * S,
        badgeY: -0.095 * S,
        badgeZ: 0.145 * S,
        standZ: -0.20 * S,
        tiltRad: THREE.MathUtils.degToRad(ringTiltDeg),
        labelY: bellPivotY + 0.24 * S
    });

    const matBell = makeMat('mat_bell_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.90, hdrClearcoat: 0.55
    });
    const matTrim = makeMat('mat_bell_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_plinth_base', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_alert_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_frosted_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.44, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_alert;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bell_body) matByName.mat_bell_body.color.set(p.body);
        if (matByName.mat_bell_trim) matByName.mat_bell_trim.color.set(p.trim);
        if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
        if (matByName.mat_frosted_glass) matByName.mat_frosted_glass.color.set(p.glass);
        if (matByName.mat_alert_glow) {
            matByName.mat_alert_glow.color.set(g);
            setDayEmissive(matByName.mat_alert_glow, g, 0.32);
            setNightEmissive(matByName.mat_alert_glow, g, 1.45);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const topPad = makeMesh(
            'showcase_plinth_top_pad',
            makeRoundedBox(L.plinthW - 0.09 * S, 0.022 * S, L.plinthD - 0.09 * S, 0.010 * S, 2, roleProfile.smoothness),
            matTrim
        );
        topPad.position.set(0, L.plinthH + 0.008 * S, 0);
        animGroup.add(topPad);

        const footGeo = makeRoundedBox(0.10 * S, 0.026 * S, 0.10 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matTrim
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_bell_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121722';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(58, h * 0.5, 22, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ALERTS · 3 NEW', 102, h * 0.52, w - 128);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaque, [0.29 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const standCollar = makeMesh(
            'showcase_stand_collar',
            makeRoundedBox(0.16 * S, 0.044 * S, 0.16 * S, 0.016 * S, 2, 2.5),
            matPlinth
        );
        standCollar.position.set(0, L.plinthH + 0.022 * S, L.standZ);
        animGroup.add(standCollar);

        const standArmPts = [
            [0, L.plinthH + 0.01 * S, L.standZ],
            [0, L.plinthH + 0.44 * S, L.standZ - 0.055 * S],
            [0, L.bellPivotY + 0.08 * S, L.standZ - 0.015 * S],
            [0, L.bellPivotY + 0.105 * S, -0.05 * S],
            [0, L.bellPivotY + 0.055 * S, 0]
        ];
        const standArm = markNamedPart(makeMesh(
            'showcase_stand_arm',
            makeTaperedTube(standArmPts, [0.036 * S, 0.030 * S, 0.026 * S, 0.024 * S, 0.022 * S], 22, 12, {
                profile: 'round', capEnds: true
            }),
            matTrim
        ));
        animGroup.add(standArm);

        const standTopHub = makeMesh(
            'showcase_stand_hub',
            makeRoundedBox(0.085 * S, 0.055 * S, 0.085 * S, 0.016 * S, 2, 2.5),
            matPlinth
        );
        standTopHub.position.set(0, L.bellPivotY + 0.052 * S, 0);
        animGroup.add(standTopHub);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bellPivotY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['z', 'y'],
        limitsDeg: { z: [-28, 28], y: [-18, 18] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: hasPedestal ? 0 : 0.018 * S, bobHz: 0.9, swayAmpDeg: 14, swayHz: 2.2 }
    }));

    const bellTiltOffset = makeOffsetGroup(corePivot, 'bell_tilt_offset', { rot: [0, 0, L.tiltRad], pos: [0, 0, 0] });

    const yokeBar = markNamedPart(makeMesh(
        'bell_yoke_bar',
        makeRoundedBox(0.22 * S, 0.044 * S, 0.054 * S, 0.016 * S, 2, 2.5),
        matPlinth
    ));
    yokeBar.position.set(0, 0.022 * S, 0);
    bellTiltOffset.add(yokeBar);

    const yokeCapGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`bell_yoke_cap_${sx > 0 ? 'l' : 'r'}`, yokeCapGeo, matTrim);
        cap.position.set(sx * 0.11 * S, 0.022 * S, 0);
        bellTiltOffset.add(cap);
    }
    yokeCapGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(L.rLoop, 0.019 * S, 10, 22);
    const topLoop = markNamedPart(makeMesh('bell_top_loop', loopGeo, matTrim));
    topLoop.position.set(0, -0.010 * S, 0);
    bellTiltOffset.add(topLoop);
    loopGeo.dispose();

    const crownPts = [
        [0, 0.0],
        [0.088 * S, 0.0],
        [0.095 * S, 0.022 * S],
        [0.072 * S, 0.048 * S],
        [0.044 * S, 0.058 * S],
        [0, 0.062 * S]
    ];
    const crownCap = makeMesh('bell_crown_cap', makeLatheProfile(crownPts, 24), matTrim);
    crownCap.position.set(0, -0.096 * S, 0);
    bellTiltOffset.add(crownCap);

    const bellProfile = [
        [0, -L.bellH + 0.032 * S],
        [L.rBellRim - 0.042 * S, -L.bellH + 0.030 * S],
        [L.rBellRim - 0.012 * S, -L.bellH],
        [L.rBellRim + 0.008 * S, -L.bellH + 0.016 * S],
        [L.rBellRim - 0.004 * S, -L.bellH + 0.052 * S],
        [L.rBellDome + 0.042 * S, -L.bellH * 0.72],
        [L.rBellDome + 0.012 * S, -L.bellH * 0.50],
        [L.rBellDome, -L.bellH * 0.28],
        [L.rBellDome * 0.86, -L.bellH * 0.14],
        [L.rBellDome * 0.54, -L.bellH * 0.05],
        [0, -0.022 * S]
    ];
    const bellDome = markNamedPart(makeMesh('bell_dome_shell', makeLatheProfile(bellProfile, 28), matBell));
    bellDome.position.set(0, -0.042 * S, 0);
    bellTiltOffset.add(bellDome);

    const cavityProfile = [
        [0, -L.bellH + 0.042 * S],
        [L.rBellRim - 0.054 * S, -L.bellH + 0.042 * S],
        [L.rBellRim - 0.048 * S, -L.bellH + 0.064 * S],
        [L.rBellDome * 0.72, -L.bellH * 0.45],
        [0, -L.bellH * 0.28]
    ];
    const bellCavity = makeMesh('bell_inner_cavity', makeLatheProfile(cavityProfile, 20), matPlinth);
    bellCavity.position.set(0, -0.042 * S, 0);
    bellTiltOffset.add(bellCavity);

    const rimGeo = new THREE.TorusGeometry(L.rBellRim - 0.002 * S, 0.020 * S, 10, 28);
    const rimCollar = makeMesh('bell_rim_collar', rimGeo, matTrim);
    rimCollar.rotation.x = Math.PI * 0.5;
    rimCollar.position.set(0, -0.042 * S - L.bellH + 0.026 * S, 0);
    bellTiltOffset.add(rimCollar);
    rimGeo.dispose();

    const waistGeo = new THREE.TorusGeometry(L.rBellDome + 0.016 * S, 0.014 * S, 8, 28);
    const waistBand = makeMesh('bell_waist_band', waistGeo, matTrim);
    waistBand.rotation.x = Math.PI * 0.5;
    waistBand.position.set(0, -0.042 * S - L.bellH * 0.50, 0);
    bellTiltOffset.add(waistBand);
    waistGeo.dispose();

    const crestBezel = makeMesh(
        'bell_front_crest_bezel',
        makeRoundedBox(0.088 * S, 0.132 * S, 0.036 * S, 0.018 * S, 2, 2.5),
        matTrim
    );
    crestBezel.position.set(0, -0.042 * S - L.bellH * 0.46, L.rBellDome + 0.008 * S);
    crestBezel.rotation.x = -0.14;
    bellTiltOffset.add(crestBezel);

    const crestGem = makeMesh(
        'bell_front_crest_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))),
        matGlow,
        false
    );
    crestGem.scale.set(0.85, 1.25, 0.55);
    crestGem.position.set(0, -0.042 * S - L.bellH * 0.46, L.rBellDome + 0.028 * S);
    bellTiltOffset.add(crestGem);

    const rearVent = makeMesh(
        'bell_rear_vent_housing',
        makeRecessedPanel(0.15 * S, 0.12 * S, 0.034 * S, 0.020 * S, 0.018 * S, 0.005 * S, { upAxis: '-z' }),
        matPlinth
    );
    rearVent.position.set(0, -0.042 * S - L.bellH * 0.48, -(L.rBellDome + 0.010 * S));
    rearVent.rotation.x = 0.14;
    bellTiltOffset.add(rearVent);

    const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const rearRivet = makeMesh(`bell_rear_fastener_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
        rearRivet.position.set(sx * 0.095 * S, -0.042 * S - L.bellH * 0.48, -(L.rBellDome + 0.002 * S));
        bellTiltOffset.add(rearRivet);

        const sideRivet = makeMesh(`bell_side_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
        sideRivet.position.set(sx * (L.rBellDome + 0.026 * S), -0.042 * S - L.bellH * 0.50, 0);
        bellTiltOffset.add(sideRivet);
    }
    rivetGeo.dispose();

    const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', bellTiltOffset, [0, -0.042 * S - L.bellH * 0.26, 0], {
        role: 'pendulum', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-28, 28] }
    }));
    const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_offset', { rot: [0, 0, -L.tiltRad * 0.42], pos: [0, 0, 0] });

    const clapperStemLen = L.bellH * 0.78;
    const clapperStemPts = [
        [0, 0],
        [0.018 * S, 0],
        [0.015 * S, -clapperStemLen * 0.5],
        [0.022 * S, -clapperStemLen],
        [0, -clapperStemLen]
    ];
    const clapperStem = makeMesh('bell_clapper_stem', makeLatheProfile(clapperStemPts, 12), matTrim);
    clapperOffset.add(clapperStem);

    const clapperBallGeo = new THREE.SphereGeometry(L.rClapper, 18, 14);
    const clapperBall = markNamedPart(makeMesh('bell_clapper_ball', clapperBallGeo, matTrim));
    clapperBall.position.set(0, -clapperStemLen - L.rClapper * 0.55, 0);
    clapperOffset.add(clapperBall);
    clapperBallGeo.dispose();

    const clapperBandGeo = new THREE.TorusGeometry(L.rClapper * 0.98, 0.011 * S, 8, 20);
    const clapperBand = makeMesh('bell_clapper_ring', clapperBandGeo, matGlow);
    clapperBand.rotation.x = Math.PI * 0.5;
    clapperBand.position.set(0, -clapperStemLen - L.rClapper * 0.55, 0);
    clapperOffset.add(clapperBand);
    clapperBandGeo.dispose();

    makeStrutBetween(
        'notif_badge_strut',
        [L.rBellDome * 0.68, -0.042 * S - L.bellH * 0.16, 0.065 * S],
        [L.badgeX, L.badgeY, L.badgeZ - 0.012 * S],
        0.020 * S,
        matTrim,
        { embed: 0.016 * S, radialSeg: 10, parent: bellTiltOffset }
    );

    const notifBadgeHousing = markNamedPart(makeMesh(
        'notif_badge_housing',
        makeRoundedBox(L.rBadge * 2, L.rBadge * 2, L.badgeThick, L.rBadge * 0.85, 3, 2.6),
        matGlow
    ));
    notifBadgeHousing.position.set(L.badgeX, L.badgeY, L.badgeZ);
    bellTiltOffset.add(notifBadgeHousing);

    const badgeBezelGeo = new THREE.TorusGeometry(L.rBadge * 0.94, 0.014 * S, 10, 24);
    const badgeBezel = makeMesh('notif_badge_bezel', badgeBezelGeo, matTrim);
    badgeBezel.position.set(L.badgeX, L.badgeY, L.badgeZ + L.badgeThick * 0.25);
    bellTiltOffset.add(badgeBezel);
    badgeBezelGeo.dispose();

    const badgeBackCap = makeMesh(
        'notif_badge_back_cap',
        makeRoundedBox(L.rBadge * 1.45, L.rBadge * 1.45, 0.018 * S, L.rBadge * 0.62, 2, 2.5),
        matTrim
    );
    badgeBackCap.position.set(L.badgeX, L.badgeY, L.badgeZ - L.badgeThick * 0.5 - 0.002 * S);
    bellTiltOffset.add(badgeBackCap);

    const matBadgeDecal = makeCanvasDecal('mat_notif_count_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 280px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('3', w * 0.5, h * 0.54, w * 0.64);
    }, {
        size: 512, clipCircle: true,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('notif_badge_face', notifBadgeHousing, matBadgeDecal, [L.rBadge * 1.56, L.rBadge * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: bellTiltOffset
    });

    if (hasSoundWaves) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bellPivotY - L.bellH * 0.45, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y', 'z'],
            idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 1.2, swayAmpDeg: 5, swayHz: 2.2 }
        }));

        const buildArcPoints = (side, rArc, spanDeg, segs) => {
            const pts = [];
            for (let i = 0; i <= segs; i++) {
                const u = i / segs;
                const ang = THREE.MathUtils.degToRad((u - 0.5) * spanDeg);
                const x = side * Math.cos(ang) * rArc;
                const y = Math.sin(ang) * rArc;
                pts.push([x, y, 0.02 * S]);
            }
            return pts;
        };

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
        for (const side of [-1, 1]) {
            const tag = side > 0 ? 'l' : 'r';
            const innerWave = makeMesh(
                `sound_wave_inner_${tag}`,
                makeTaperedTube(buildArcPoints(side, 0.36 * S, 54, 12), [0.009 * S, 0.022 * S, 0.009 * S], 14, 10, {
                    profile: 'round', capEnds: true
                }),
                matGlow,
                false
            );
            innerWave.userData.allowFloat = true;
            ringPivot.add(innerWave);

            const outerWave = makeMesh(
                `sound_wave_outer_${tag}`,
                makeTaperedTube(buildArcPoints(side, 0.45 * S, 68, 14), [0.008 * S, 0.019 * S, 0.008 * S], 16, 10, {
                    profile: 'round', capEnds: true
                }),
                matGlass,
                false
            );
            outerWave.userData.allowFloat = true;
            ringPivot.add(outerWave);

            const spark = makeMesh(`sound_wave_spark_${tag}`, sparkGeo, matGlow, false);
            spark.position.set(side * 0.51 * S, 0.14 * S, 0.02 * S);
            spark.userData.allowFloat = true;
            ringPivot.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_bell_icon_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}