// Asset: ui_video_play_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Style: vinyl_chibi
// 3-layer G2 rounded video player frame, beveled play glyph core, scrubber UI decal, rear VESA hub & orbital halo.

export const meta = {
    id: 'ui_video_play_icon',
    name: '3D Video Play Icon Showcase',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.70, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'media_player'],
    sceneTags: ['ui', 'icon', 'video', 'play', 'media', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_stream', options: ['crimson_stream', 'saas_cobalt', 'studio_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        orbitNodeCount: { type: 'number', group: 'structure', default: 3, min: 0, max: 4, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Stream Hero',
            values: { colorway: 'crimson_stream', accentColor: '', extrudeDepth: 0.22, orbitNodeCount: 3, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Minimal Icon',
            values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.16, orbitNodeCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Studio Obsidian Award',
            values: { colorway: 'studio_obsidian', accentColor: '#FF9E2C', extrudeDepth: 0.30, orbitNodeCount: 4, hasPedestal: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Broadcast Neon',
            values: { colorway: 'crimson_stream', accentColor: '#00E5FF', extrudeDepth: 0.24, orbitNodeCount: 3, hasPedestal: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Floating Cobalt Halo',
            values: { colorway: 'saas_cobalt', accentColor: '#FF3B6B', extrudeDepth: 0.20, orbitNodeCount: 2, hasPedestal: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ui_audio_waveform_icon', 'ui_cloud_upload_badge', 'ui_notification_bell_3d', 'ui_analytics_chart_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_stream', 'saas_cobalt', 'studio_obsidian'], 'crimson_stream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.30, 0.22);
    const orbitNodeCount = clampInt(options.orbitNodeCount, 0, 4, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, orbitNodeCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        crimson_stream: { frame: '#D6384B', glyph: '#FFF6E5', metal: '#B8C4D0', plinth: '#232832', glow: '#FF3B6B' },
        saas_cobalt: { frame: '#2F6FD6', glyph: '#F4F8FC', metal: '#C6D2DF', plinth: '#222733', glow: '#00E5FF' },
        studio_obsidian: { frame: '#343B46', glyph: '#F2E8DC', metal: '#D4A24C', plinth: '#1E2128', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_stream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        stemH: 0.20 * S,
        badgeW: 0.92 * S,
        badgeH: 0.66 * S,
        badgeD: extrudeDepth * S,
        rOrbit: 0.58 * S,
        rTube: 0.018 * S,
        rBead: 0.036 * S,
        rRiv: 0.018 * S,
        rScrew: 0.012 * S
    });

    const matFrame = makeMat('mat_ui_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.30, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.16
    });
    const matGlyph = makeMat('mat_ui_glyph', 'primary_surface', {
        color: pal.glyph, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_ui_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_ui_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_ui_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide, renderOrder: 2
    });
    const matGlow = makeMat('mat_ui_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_stream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ui_frame) matByName.mat_ui_frame.color.set(p.frame);
        if (matByName.mat_ui_glyph) matByName.mat_ui_glyph.color.set(p.glyph);
        if (matByName.mat_ui_metal) matByName.mat_ui_metal.color.set(p.metal);
        if (matByName.mat_ui_plinth) matByName.mat_ui_plinth.color.set(p.plinth);
        if (matByName.mat_ui_glow) {
            matByName.mat_ui_glow.color.set(g);
            setDayEmissive(matByName.mat_ui_glow, g, 0.35);
            setNightEmissive(matByName.mat_ui_glow, g, 1.50);
        }
    });

    const badgeY = hasPedestal ? (L.plinthH + L.stemH + L.badgeH * 0.5) : 0;

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_ui_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.moveTo(42, h * 0.28);
            ctx2d.lineTo(82, h * 0.50);
            ctx2d.lineTo(42, h * 0.72);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PLAY 4K HDR', 106, h * 0.50, w - 134);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stem = markNamedPart(makeMesh(
            'showcase_stem',
            makeRoundedBox(0.14 * S, L.stemH + 0.04 * S, 0.14 * S, 0.026 * S, 2, 2.5),
            matMetal
        ));
        stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
        animGroup.add(stem);

        const collarGeo = makeRoundedBox(0.24 * S, 0.036 * S, 0.22 * S, 0.014 * S, 2, roleProfile.smoothness);
        const collarBot = makeMesh('showcase_stem_collar_bot', collarGeo, matFrame);
        collarBot.position.set(0, L.plinthH + 0.016 * S, 0);
        const collarTop = makeMesh('showcase_stem_collar_top', collarGeo, matFrame);
        collarTop.position.set(0, L.plinthH + L.stemH - 0.008 * S, 0);
        animGroup.add(collarBot, collarTop);
        collarGeo.dispose();
    }

    const badgeOuter = markNamedPart(makeMesh(
        'player_frame_outer',
        makeRoundedBox(L.badgeW, L.badgeH, L.badgeD, 0.105 * S, 3, 2.6),
        matFrame
    ));
    badgeOuter.position.set(0, badgeY, 0);

    const badgeRecess = markNamedPart(makeMesh(
        'player_screen_cavity',
        makeRecessedPanel(L.badgeW * 0.78, L.badgeH * 0.70, 0.048 * S, 0.032 * S, 0.028 * S, 0.008 * S),
        matPlinth
    ));
    badgeRecess.position.set(0, badgeY + 0.020 * S, L.badgeD * 0.5 - 0.016 * S);

    const screenGlass = makeMesh(
        'player_screen_glass',
        makeRoundedBox(L.badgeW * 0.70, L.badgeH * 0.62, 0.008 * S, 0.004 * S, 1, 2.2),
        matGlass,
        false
    );
    screenGlass.position.set(0, badgeY + 0.020 * S, L.badgeD * 0.5 - 0.002 * S);

    const rearVent = markNamedPart(makeMesh(
        'player_rear_vent',
        makeRecessedPanel(L.badgeW * 0.64, L.badgeH * 0.42, 0.042 * S, 0.028 * S, 0.024 * S, 0.006 * S),
        matPlinth
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, badgeY, -L.badgeD * 0.5 + 0.014 * S);

    const rearHub = markNamedPart(makeMesh(
        'player_rear_vesa_hub',
        makeRoundedBox(0.24 * S, 0.24 * S, 0.036 * S, 0.022 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    rearHub.position.set(0, badgeY, -L.badgeD * 0.5 - 0.006 * S);
    animGroup.add(badgeOuter, badgeRecess, screenGlass, rearVent, rearHub);

    const matTimeline = makeCanvasDecal('mat_ui_timeline_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#333C4D';
        ctx2d.fillRect(24, h * 0.40, w - 48, h * 0.20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(24, h * 0.40, (w - 48) * 0.62, h * 0.20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(24 + (w - 48) * 0.62, h * 0.50, h * 0.28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillStyle = '#DDE5F0';
        ctx2d.fillText('02:14', 24, h * 0.80, 120);
        ctx2d.textAlign = 'right';
        ctx2d.fillText('03:40', w - 24, h * 0.80, 120);
    }, {
        width: 512, height: 96, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('player_timeline_decal', badgeOuter, matTimeline, [L.badgeW * 0.56, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, -L.badgeH * 0.42], parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, badgeY + 0.020 * S, L.badgeD * 0.5 + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    }));
    const playPts = [[-0.105 * S, -0.132 * S], [0.145 * S, 0], [-0.105 * S, 0.132 * S]];
    const playBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(playPts, 0.056 * S, 0.014 * S, {
        axis: 'z', cornerRadius: 0.024 * S, cornerSegments: 4, bevelSegments: 3, smoothBevel: true
    }));
    const playBody = markNamedPart(makeMesh('play_glyph_body', playBodyGeo, matGlyph));

    const playCorePts = [[-0.058 * S, -0.072 * S], [0.084 * S, 0], [-0.058 * S, 0.072 * S]];
    const playCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(playCorePts, 0.020 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
    }));
    const playCore = markNamedPart(makeMesh('play_glyph_core_glow', playCoreGeo, matGlow, false));
    playCore.position.set(0.004 * S, 0, 0.026 * S);

    const playBackBoss = makeMesh(
        'play_glyph_back_plate',
        makeRoundedBox(0.11 * S, 0.11 * S, 0.040 * S, 0.014 * S, 2, 2.4),
        matMetal
    );
    playBackBoss.position.set(-0.012 * S, 0, -0.026 * S);
    corePivot.add(playBody, playCore, playBackBoss);

    const rivetGeo = new THREE.SphereGeometry(L.rRiv, 8, 6);
    const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.014 * S, 8);
    screwGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`player_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.badgeW * 0.43), badgeY + sy * (L.badgeH * 0.40), L.badgeD * 0.5 + 0.002 * S);
            animGroup.add(riv);

            const screw = makeMesh(`player_vesa_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matPlinth);
            screw.position.set(sx * 0.082 * S, badgeY + sy * 0.082 * S, -L.badgeD * 0.5 - 0.022 * S);
            animGroup.add(screw);
        }
        const sideFin = makeMesh(
            `player_side_fin_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.040 * S, L.badgeH * 0.52, L.badgeD * 0.56, 0.012 * S, 2, roleProfile.smoothness),
            matMetal
        );
        sideFin.position.set(sx * (L.badgeW * 0.5 + 0.012 * S), badgeY, 0);
        animGroup.add(sideFin);

        const botPad = makeMesh(
            `player_bottom_pad_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.14 * S, 0.028 * S, L.badgeD * 0.62, 0.010 * S, 2, roleProfile.smoothness),
            matPlinth
        );
        botPad.position.set(sx * (L.badgeW * 0.28), badgeY - L.badgeH * 0.5 - 0.006 * S, 0);
        animGroup.add(botPad);
    }
    rivetGeo.dispose();
    screwGeo.dispose();

    const btnGeo = makeRoundedBox(0.11 * S, 0.030 * S, 0.056 * S, 0.010 * S, 2, roleProfile.smoothness);
    const btnVolDn = makeMesh('player_top_btn_vol_dn', btnGeo, matMetal);
    btnVolDn.position.set(-0.22 * S, badgeY + L.badgeH * 0.5 + 0.006 * S, 0);
    const btnVolUp = makeMesh('player_top_btn_vol_up', btnGeo, matMetal);
    btnVolUp.position.set(-0.08 * S, badgeY + L.badgeH * 0.5 + 0.006 * S, 0);
    const recDot = makeMesh(
        'player_top_rec_dot',
        makeRoundedBox(0.056 * S, 0.028 * S, 0.056 * S, 0.012 * S, 2, 2.4),
        matGlow,
        false
    );
    recDot.position.set(0.24 * S, badgeY + L.badgeH * 0.5 + 0.006 * S, 0);
    animGroup.add(btnVolDn, btnVolUp, recDot);
    btnGeo.dispose();

    if (orbitNodeCount > 0) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, badgeY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, L.rTube, 10, 32);
        const ringMesh = markNamedPart(makeMesh('showcase_orbit_ring', ringGeo, matMetal));
        ringMesh.rotation.set(0.42, 0, 0.22);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(L.rBead, 12, 10);
        const ringEuler = new THREE.Euler(0.42, 0, 0.22);
        for (let i = 0; i < orbitNodeCount; i++) {
            const ang = (i / orbitNodeCount) * Math.PI * 2 + 0.35;
            const pt = new THREE.Vector3(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0).applyEuler(ringEuler);
            const bead = makeMesh(`orb_${i + 1}`, beadGeo, i % 2 === 0 ? matGlow : matGlyph, i % 2 !== 0);
            bead.position.copy(pt);
            bead.userData.allowFloat = true;
            ringPivot.add(bead);
        }
        beadGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, badgeY + L.badgeH * 0.5 + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_video_play_icon', type: 'box', parentNode: animGroup, layer: 'prop' });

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