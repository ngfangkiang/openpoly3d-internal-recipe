// Asset: triangle_play_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Sculpted 3D rounded triangle play button with recessed cavity, glowing core, and optional pedestal/orbit ring.
// Hardware: handheld_showcase (core_pivot + optional ring_1_pivot + label_anchor socket + auto collider).

export const meta = {
    id: 'triangle_play_icon',
    name: 'Triangle Play Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'media_control'],
    sceneTags: ['ui', 'icon', 'play', 'triangle', 'media', 'video', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_stream', options: ['crimson_stream', 'saas_cobalt', 'mint_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Stream Hero',
            values: { colorway: 'crimson_stream', accentColor: '', extrudeDepth: 0.22, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Mint Glyph',
            values: { colorway: 'mint_studio', accentColor: '', extrudeDepth: 0.16, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Cobalt Studio',
            values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.30, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Broadcast Glow',
            values: { colorway: 'crimson_stream', accentColor: '#FF3B6B', extrudeDepth: 0.24, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Cobalt Desk Icon',
            values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.20, hasPedestal: true, hasOrbitRing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['pause_media_icon', 'volume_speaker_icon', 'fast_forward_icon', 'studio_record_badge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_stream', 'saas_cobalt', 'mint_studio'], 'crimson_stream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.30, 0.22);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        crimson_stream: { frame: '#D93B4E', metal: '#DCE4EC', dark: '#222732', glow: '#FF9E2C' },
        saas_cobalt: { frame: '#2F6FD6', metal: '#E4ECF4', dark: '#1F2530', glow: '#00E5FF' },
        mint_studio: { frame: '#3B8C5A', metal: '#EAF4F0', dark: '#232D2B', glow: '#66FFAA' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_stream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        rTri: 0.38 * S,
        bodyD: extrudeDepth * S,
        plinthW: 0.72 * S,
        plinthH: 0.14 * S,
        plinthD: 0.52 * S,
        stemH: 0.24 * S,
        bodyY: hasPedestal ? (0.14 + 0.18 + 0.36) * S : 0,
        rOrbit: 0.52 * S
    });

    const matFrame = makeMat('mat_play_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.30, metalness: 0.12, hdrClearcoat: 0.68
    });
    const matMetal = makeMat('mat_play_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_play_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_play_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_play_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_stream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_play_frame) matByName.mat_play_frame.color.set(p.frame);
        if (matByName.mat_play_metal) matByName.mat_play_metal.color.set(p.metal);
        if (matByName.mat_play_dark) matByName.mat_play_dark.color.set(p.dark);
        if (matByName.mat_play_glow) {
            matByName.mat_play_glow.color.set(g);
            setDayEmissive(matByName.mat_play_glow, g, 0.40);
            setNightEmissive(matByName.mat_play_glow, g, 1.55);
        }
    });

    const triPoints = (r) => [
        [r * 1.05, 0],
        [-r * 0.68, r * 0.92],
        [-r * 0.68, -r * 0.92]
    ];

    // Primary 3-layer sandwich: outer G2 triangle chassis + hollow metallic bezel + dark shadow cavity
    const chassisGeo = makeBeveledExtrude(triPoints(L.rTri), L.bodyD, 0.024 * S, {
        axis: 'z', cornerRadius: 0.082 * S, cornerSegments: 4, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.12
    });
    const chassisMesh = markNamedPart(makeMesh('play_chassis_outer', chassisGeo, matFrame));
    chassisMesh.position.set(0, L.bodyY, 0);
    animGroup.add(chassisMesh);

    const bezelGeo = makeBeveledExtrude(triPoints(L.rTri * 0.84), 0.044 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.024 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true,
        holes: [triPoints(L.rTri * 0.60)]
    });
    const bezelMesh = markNamedPart(makeMesh('play_front_bezel', bezelGeo, matMetal));
    bezelMesh.position.set(0, L.bodyY, L.bodyD * 0.5 + 0.020 * S);
    animGroup.add(bezelMesh);

    const cavityGeo = makeBeveledExtrude(triPoints(L.rTri * 0.62), 0.024 * S, 0.004 * S, {
        axis: 'z', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 2
    });
    const cavityMesh = makeMesh('play_front_cavity', cavityGeo, matDark);
    cavityMesh.position.set(0, L.bodyY, L.bodyD * 0.5 + 0.010 * S);
    animGroup.add(cavityMesh);

    // Proud play-glyph core inside core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyY, L.bodyD * 0.5 + 0.044 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    const coreTriGeo = makeBeveledExtrude(triPoints(L.rTri * 0.42), 0.036 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.028 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.14
    });
    const coreTriMesh = makeMesh('play_core_triangle', coreTriGeo, matGlow, false);
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    const coreGemMesh = makeMesh('play_core_center_gem', coreGemGeo, matMetal, false);
    coreGemMesh.position.set(0.015 * S, 0, 0.022 * S);
    coreGemMesh.scale.set(1.15, 0.95, 0.55);
    corePivot.add(coreTriMesh, coreGemMesh);

    // Protective front glass lens shield inside outer bezel rim
    const glassGeo = makeBeveledExtrude(triPoints(L.rTri * 0.58), 0.008 * S, 0.002 * S, {
        axis: 'z', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 1
    });
    const glassMesh = makeMesh('play_front_glass_shield', glassGeo, matGlass, false);
    glassMesh.position.set(0, L.bodyY, L.bodyD * 0.5 + 0.038 * S);
    animGroup.add(glassMesh);

    // Edge bumper rails, recessed LED strips, and 6 corner hardware rivets
    const edgeVerts = triPoints(L.rTri * 0.96);
    const edgeNames = ['top', 'left', 'bot'];
    for (let i = 0; i < 3; i++) {
        const a = edgeVerts[i];
        const b = edgeVerts[(i + 1) % 3];
        const dx = b[0] - a[0];
        const dy = b[1] - a[1];
        const edgeLen = Math.hypot(dx, dy);
        const mx = (a[0] + b[0]) * 0.5;
        const my = (a[1] + b[1]) * 0.5;
        const nx = dy / edgeLen;
        const ny = -dx / edgeLen;
        const ang = Math.atan2(dy, dx);

        const rail = makeMesh(
            `play_edge_rail_${edgeNames[i]}`,
            makeRoundedBox(edgeLen * 0.44, 0.028 * S, L.bodyD * 0.52, 0.008 * S, 2, roleProfile.smoothness),
            matMetal
        );
        rail.position.set(mx - nx * 0.006 * S, L.bodyY + my - ny * 0.006 * S, 0);
        rail.rotation.z = ang;
        animGroup.add(rail);

        const led = makeMesh(
            `play_edge_led_${edgeNames[i]}`,
            makeRoundedBox(edgeLen * 0.28, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.2),
            matGlow,
            false
        );
        led.position.set(mx + nx * 0.010 * S, L.bodyY + my + ny * 0.010 * S, 0);
        led.rotation.z = ang;
        animGroup.add(led);
    }

    const rRivet = 0.018 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    const rivetPts = triPoints(L.rTri * 0.88);
    for (let i = 0; i < 3; i++) {
        const [rx, ry] = rivetPts[i];
        const rf = makeMesh(`play_corner_rivet_f_${i}`, rivetGeo, matMetal);
        rf.position.set(rx, L.bodyY + ry, L.bodyD * 0.5 + 0.018 * S);
        rf.scale.set(1, 1, 0.65);
        const rb = makeMesh(`play_corner_rivet_b_${i}`, rivetGeo, matMetal);
        rb.position.set(rx, L.bodyY + ry, -L.bodyD * 0.5 - 0.018 * S);
        rb.scale.set(1, 1, 0.65);
        animGroup.add(rf, rb);
    }
    rivetGeo.dispose();

    // Back 3/4 polish: recessed cooling vent, rear mounting hub, cooling fins, port collar & status LED
    const rearVent = markNamedPart(makeMesh(
        'play_rear_vent',
        makeRecessedPanel(0.30 * S, 0.24 * S, 0.036 * S, 0.028 * S, 0.022 * S, 0.006 * S),
        matDark
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(-0.04 * S, L.bodyY, -L.bodyD * 0.5 - 0.010 * S);

    const rearHub = makeMesh(
        'play_rear_hub',
        makeRoundedBox(0.16 * S, 0.14 * S, 0.034 * S, 0.014 * S, 2, roleProfile.smoothness),
        matMetal
    );
    rearHub.position.set(-0.04 * S, L.bodyY, -L.bodyD * 0.5 - 0.016 * S);

    const finGeo = makeRoundedBox(0.22 * S, 0.020 * S, 0.024 * S, 0.006 * S, 2, 2.4);
    const rearFinTop = makeMesh('play_rear_fin_top', finGeo, matMetal);
    rearFinTop.position.set(-0.04 * S, L.bodyY + 0.088 * S, -L.bodyD * 0.5 - 0.018 * S);
    const rearFinBot = makeMesh('play_rear_fin_bot', finGeo, matMetal);
    rearFinBot.position.set(-0.04 * S, L.bodyY - 0.088 * S, -L.bodyD * 0.5 - 0.018 * S);
    finGeo.dispose();

    const portCollar = makeMesh(
        'play_rear_port_collar',
        makeRoundedBox(0.075 * S, 0.032 * S, 0.026 * S, 0.008 * S, 2, 2.4),
        matDark
    );
    portCollar.position.set(-0.04 * S, L.bodyY - 0.028 * S, -L.bodyD * 0.5 - 0.028 * S);

    const rearLed = makeMesh(
        'play_rear_status_led',
        makeRoundedBox(0.046 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.2),
        matGlow,
        false
    );
    rearLed.position.set(-0.04 * S, L.bodyY + 0.028 * S, -L.bodyD * 0.5 - 0.030 * S);
    animGroup.add(rearVent, rearHub, rearFinTop, rearFinBot, portCollar, rearLed);

    // Optional studio pedestal + angled cradle + 512px media telemetry plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'play_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matDark
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.10 * S, 0.026 * S, 0.10 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`play_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'play_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_play_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.moveTo(42, h * 0.28);
            ctx2d.lineTo(86, h * 0.50);
            ctx2d.lineTo(42, h * 0.72);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('PLAY  01:24', 110, h * 0.48, w - 140);
            ctx2d.fillStyle = '#334055';
            ctx2d.fillRect(110, h * 0.64, w - 150, 16);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(110, h * 0.64, (w - 150) * 0.62, 16);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('play_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Stem embeds solidly into plinth and bottom edge of triangle chassis
        const stem = makeMesh(
            'play_pedestal_stem',
            makeRoundedBox(0.12 * S, L.stemH + 0.16 * S, 0.12 * S, 0.022 * S, 2, 2.5),
            matMetal
        );
        stem.position.set(-0.04 * S, L.plinthH + (L.stemH + 0.12 * S) * 0.5 - 0.02 * S, 0);

        const stemCollarBot = makeMesh(
            'play_stem_collar_bot',
            makeRoundedBox(0.20 * S, 0.036 * S, 0.20 * S, 0.012 * S, 2, roleProfile.smoothness),
            matFrame
        );
        stemCollarBot.position.set(-0.04 * S, L.plinthH + 0.016 * S, 0);

        const cradleAngle = Math.atan2(0.92, 1.73);
        const cradleSaddle = makeMesh(
            'play_cradle_saddle',
            makeRoundedBox(0.22 * S, 0.044 * S, L.bodyD * 0.72, 0.012 * S, 2, roleProfile.smoothness),
            matMetal
        );
        cradleSaddle.position.set(-0.04 * S, L.bodyY - L.rTri * 0.58, 0);
        cradleSaddle.rotation.z = cradleAngle;
        animGroup.add(stem, stemCollarBot, cradleSaddle);
    }

    // Optional orbiting media progress ring with 2 kinetic beads
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, 28);
        const ringMesh = makeMesh('play_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.set(0.48, 0, 0.22);
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const rBead = 0.030 * S;
        const beadGeo = new THREE.SphereGeometry(rBead, 10, 8);
        for (const [idx, sgn] of [-1, 1].entries()) {
            const bead = makeMesh(`play_orbit_bead_${idx}`, beadGeo, matGlow, false);
            bead.position.set(sgn * L.rOrbit * Math.cos(0.22), sgn * L.rOrbit * Math.sin(0.22), 0);
            ringMesh.add(bead);
        }
        beadGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.bodyY + L.rTri * 0.96 + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_play_icon_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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