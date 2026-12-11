// Asset: zigzag_bolt_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Style: vinyl_chibi

export const meta = {
    id: 'zigzag_bolt_icon',
    name: 'Zigzag Bolt Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'lightning', 'bolt', 'energy', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'volt_amber', options: ['volt_amber', 'cyber_cyan', 'eco_mint', 'royal_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.04 },
        hasBackplate: { type: 'boolean', group: 'structure', default: true },
        orbitCount: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Volt Amber App Tile',
            values: { colorway: 'volt_amber', accentColor: '', extrudeDepth: 0.18, hasBackplate: true, orbitCount: 1, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Freestanding Bolt',
            values: { colorway: 'eco_mint', accentColor: '', extrudeDepth: 0.14, hasBackplate: false, orbitCount: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Gilded Gyro Tile',
            values: { colorway: 'royal_gold', accentColor: '', extrudeDepth: 0.26, hasBackplate: true, orbitCount: 2, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Cyber Charge Icon',
            values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', extrudeDepth: 0.20, hasBackplate: true, orbitCount: 1, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Dual-Orbit Sculpted Bolt',
            values: { colorway: 'volt_amber', accentColor: '#FF9E2C', extrudeDepth: 0.22, hasBackplate: false, orbitCount: 2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cloud_sync_icon', 'shield_lock_icon', 'battery_charge_icon', 'gear_settings_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['volt_amber', 'cyber_cyan', 'eco_mint', 'royal_gold'], 'volt_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const hasBackplate = options.hasBackplate !== undefined ? Boolean(options.hasBackplate) : true;
    const orbitCount = clampInt(options.orbitCount, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasBackplate, orbitCount, nightMode, scale: S });

    const PALETTES = {
        volt_amber: { body: '#F4B428', frame: '#E2E8F0', metal: '#475569', plinth: '#232832', glow: '#FF9E2C', glass: '#FFF3C4' },
        cyber_cyan: { body: '#2F6FD6', frame: '#DCE6F2', metal: '#3A414A', plinth: '#1E232C', glow: '#00E5FF', glass: '#8FD3F4' },
        eco_mint: { body: '#3B8C5A', frame: '#E6F5EE', metal: '#4A5D54', plinth: '#222D29', glow: '#4ADE80', glass: '#B8F3D0' },
        royal_gold: { body: '#D4A24C', frame: '#F3ECE2', metal: '#8A6A32', plinth: '#2A231E', glow: '#FFD166', glass: '#FDE8B0' }
    };
    const pal = PALETTES[colorway] || PALETTES.volt_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const boltCenterZ = hasBackplate ? 0.048 * S : 0;
    const boltD = extrudeDepth * S;
    const plateD = 0.13 * S;
    const plateCenterZ = -0.055 * S;
    const plinthH = 0.15 * S;
    const iconH = 0.88 * S;
    const iconY = plinthH + 0.20 * S + iconH * 0.5;
    const rearFaceZ = hasBackplate ? (plateCenterZ - plateD * 0.5) : (boltCenterZ - boltD * 0.5);

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH,
        plinthD: 0.56 * S,
        plateW: 0.86 * S,
        plateH: 0.92 * S,
        plateD,
        plateCenterZ,
        iconH,
        iconY,
        boltD,
        boltCenterZ,
        boltFrontZ: boltCenterZ + boltD * 0.5,
        rearFaceZ,
        rCore: 0.072 * S,
        rOrbit1: 0.56 * S,
        rOrbit2: 0.64 * S,
        rBead: 0.038 * S,
        rStud: 0.020 * S
    });

    const matBody = makeMat('mat_bolt_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.14, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.12
    });
    const matFrame = makeMat('mat_bolt_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_bolt_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_bolt_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_bolt_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bolt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.volt_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bolt_body) matByName.mat_bolt_body.color.set(p.body);
        if (matByName.mat_bolt_frame) matByName.mat_bolt_frame.color.set(p.frame);
        if (matByName.mat_bolt_metal) matByName.mat_bolt_metal.color.set(p.metal);
        if (matByName.mat_bolt_plinth) matByName.mat_bolt_plinth.color.set(p.plinth);
        if (matByName.mat_bolt_glass) matByName.mat_bolt_glass.color.set(p.glass);
        if (matByName.mat_bolt_glow) {
            matByName.mat_bolt_glow.color.set(g);
            setDayEmissive(matByName.mat_bolt_glow, g, 0.38);
            setNightEmissive(matByName.mat_bolt_glow, g, 1.55);
        }
    });

    // Plinth & Spec Plaque
    const plinth = markNamedPart(makeMesh(
        'plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCollar = makeMesh(
        'plinth_trim_collar',
        makeRoundedBox(L.plinthW * 0.86, 0.028 * S, L.plinthD * 0.84, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    );
    plinthCollar.position.set(0, L.plinthH + 0.006 * S, 0);
    animGroup.add(plinthCollar);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'plinth_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.095 * S, 0.042 * S, 0.012 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_bolt_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(64, 28);
        ctx2d.lineTo(40, 82);
        ctx2d.lineTo(58, 82);
        ctx2d.lineTo(46, 132);
        ctx2d.lineTo(86, 70);
        ctx2d.lineTo(66, 70);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('VOLT // MAX', 112, 74, w - 140);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#334155';
            ctx2d.fillRect(112 + i * 54, 96, 42, 28);
        }
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('plinth_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Support Stem & Cradle Brackets
    const stemPillar = makeMesh(
        'stem_pillar',
        makeRoundedBox(0.14 * S, 0.22 * S, 0.14 * S, 0.024 * S, 2, 2.5),
        matMetal
    );
    stemPillar.position.set(0, L.plinthH + 0.11 * S, 0);
    const stemCollarBot = makeMesh(
        'stem_collar_bot',
        makeRoundedBox(0.22 * S, 0.036 * S, 0.22 * S, 0.014 * S, 2, roleProfile.smoothness),
        matFrame
    );
    stemCollarBot.position.set(0, L.plinthH + 0.028 * S, 0);
    const stemCollarTop = makeMesh(
        'stem_collar_top',
        makeRoundedBox(0.36 * S, 0.044 * S, 0.18 * S, 0.016 * S, 2, roleProfile.smoothness),
        matFrame
    );
    stemCollarTop.position.set(0, L.plinthH + 0.20 * S, 0);
    animGroup.add(stemPillar, stemCollarBot, stemCollarTop);

    const bracketGeo = makeRoundedBox(0.042 * S, 0.11 * S, 0.12 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const bracket = makeMesh(`cradle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matMetal);
        bracket.position.set(sx * 0.14 * S, L.plinthH + 0.24 * S, 0);
        animGroup.add(bracket);
    }
    bracketGeo.dispose();

    // Optional Squircle UI App-Tile Backplate
    if (hasBackplate) {
        const plateFrame = markNamedPart(makeMesh(
            'tile_backplate_frame',
            makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.11 * S, 3, 2.6),
            matFrame
        ));
        plateFrame.position.set(0, L.iconY, L.plateCenterZ);
        const plateCavity = makeMesh(
            'tile_front_cavity',
            makeRecessedPanel(L.plateW * 0.80, L.plateH * 0.80, 0.046 * S, 0.038 * S, 0.026 * S, 0.008 * S),
            matPlinth
        );
        plateCavity.position.set(0, L.iconY, L.plateCenterZ + L.plateD * 0.5 - 0.014 * S);
        animGroup.add(plateFrame, plateCavity);

        const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const stud = makeMesh(`tile_corner_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
                stud.position.set(sx * (L.plateW * 0.39), L.iconY + sy * (L.plateH * 0.40), L.plateCenterZ + L.plateD * 0.5 + 0.003 * S);
                animGroup.add(stud);
            }
            const sideFin = makeMesh(
                `tile_side_fin_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.038 * S, L.plateH * 0.46, 0.056 * S, 0.010 * S, 2, roleProfile.smoothness),
                matMetal
            );
            sideFin.position.set(sx * (L.plateW * 0.5 + 0.012 * S), L.iconY, L.plateCenterZ);
            animGroup.add(sideFin);
        }
        studGeo.dispose();
    }

    // Primary 3-Layer Zigzag Bolt Silhouette
    const boltPoints = [
        [0.19 * S, 0.44 * S],
        [-0.08 * S, 0.44 * S],
        [-0.27 * S, -0.02 * S],
        [-0.02 * S, -0.02 * S],
        [-0.16 * S, -0.44 * S],
        [-0.09 * S, -0.44 * S],
        [0.27 * S, 0.10 * S],
        [0.02 * S, 0.10 * S]
    ];
    const boltBodyGeo = makeBeveledExtrude(boltPoints, L.boltD, 0.020 * S, {
        axis: 'z', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.22
    });
    const boltBody = markNamedPart(makeMesh('bolt_body_shell', boltBodyGeo, matBody));
    boltBody.position.set(0, L.iconY, L.boltCenterZ);
    animGroup.add(boltBody);

    const inlayPoints = boltPoints.map(([x, y]) => [x * 0.72, y * 0.76]);
    const boltInlayGeo = makeBeveledExtrude(inlayPoints, 0.030 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    });
    const boltInlay = markNamedPart(makeMesh('bolt_front_inlay', boltInlayGeo, matGlow, false));
    boltInlay.position.set(0, L.iconY, L.boltFrontZ + 0.006 * S);
    animGroup.add(boltInlay);

    const lensPoints = boltPoints.map(([x, y]) => [x * 0.80, y * 0.82]);
    const boltLensGeo = makeBeveledExtrude(lensPoints, 0.012 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    });
    const boltLens = makeMesh('bolt_front_lens', boltLensGeo, matGlass, false);
    boltLens.position.set(0, L.iconY, L.boltFrontZ + 0.028 * S);
    animGroup.add(boltLens);

    // Waist Clamps for Hardware Detail
    const clampGeo = makeRoundedBox(0.048 * S, 0.11 * S, L.boltD * 0.76, 0.010 * S, 2, roleProfile.smoothness);
    const clampL = makeMesh('bolt_waist_clamp_l', clampGeo, matMetal);
    clampL.position.set(-0.22 * S, L.iconY + 0.05 * S, L.boltCenterZ);
    clampL.rotation.z = -0.34;
    const clampR = makeMesh('bolt_waist_clamp_r', clampGeo, matMetal);
    clampR.position.set(0.22 * S, L.iconY + 0.04 * S, L.boltCenterZ);
    clampR.rotation.z = -0.34;
    animGroup.add(clampL, clampR);
    clampGeo.dispose();

    // Back-3/4 Technical Power-Cell Detail
    const rearBayW = hasBackplate ? L.plateW * 0.56 : 0.24 * S;
    const rearBayH = hasBackplate ? L.plateH * 0.44 : 0.30 * S;
    const rearBay = makeMesh(
        'bolt_rear_bay',
        makeRecessedPanel(rearBayW, rearBayH, 0.042 * S, 0.026 * S, 0.022 * S, 0.006 * S),
        matPlinth
    );
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.iconY + 0.02 * S, L.rearFaceZ + 0.012 * S);
    animGroup.add(rearBay);

    const rearFinGeo = makeRoundedBox(0.026 * S, rearBayH * 0.78, 0.036 * S, 0.006 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const rFin = makeMesh(`bolt_rear_fin_${sx > 0 ? 'l' : 'r'}`, rearFinGeo, matMetal);
        rFin.position.set(sx * (rearBayW * 0.30), L.iconY + 0.02 * S, L.rearFaceZ - 0.010 * S);
        animGroup.add(rFin);
    }
    rearFinGeo.dispose();

    const termGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.032 * S, 8);
    termGeo.rotateX(Math.PI * 0.5);
    for (const sy of [-1, 1]) {
        const term = makeMesh(`bolt_rear_terminal_${sy > 0 ? 't' : 'b'}`, termGeo, matMetal);
        term.position.set(0, L.iconY + 0.02 * S + sy * (rearBayH * 0.36), L.rearFaceZ - 0.010 * S);
        animGroup.add(term);
    }
    termGeo.dispose();

    const rearLed = makeMesh(
        'bolt_rear_led_bar',
        makeRoundedBox(rearBayW * 0.46, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matGlow,
        false
    );
    rearLed.position.set(0, L.iconY + 0.02 * S, L.rearFaceZ - 0.010 * S);
    animGroup.add(rearLed);

    // Central Energy Core Pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.iconY + 0.04 * S, L.boltFrontZ + 0.046 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh('bolt_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))), matGlow, false);
    corePivot.add(coreGem);

    // Optional Gyroscopic Orbit Rings & Charge Beads
    if (orbitCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.iconY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Geo = new THREE.TorusGeometry(L.rOrbit1, 0.020 * S, 8, 28);
        const ring1Mesh = makeMesh('orbit_ring_primary', ring1Geo, matMetal);
        ring1Mesh.rotation.set(0.52, 0, 0.28);
        ring1Mesh.userData.allowFloat = true;
        ring1Pivot.add(ring1Mesh);
        ring1Geo.dispose();

        const beadGeo = new THREE.SphereGeometry(L.rBead, 10, 8);
        for (const sgn of [-1, 1]) {
            const bead = makeMesh(`orbit_bead_1_${sgn > 0 ? 'a' : 'b'}`, beadGeo, matGlow, false);
            bead.position.set(sgn * L.rOrbit1, 0, 0);
            bead.userData.allowFloat = true;
            ring1Mesh.add(bead);
        }

        if (orbitCount >= 2) {
            const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.iconY, 0], {
                role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
                idleMotion: { spinRpm: -12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
            }));
            const ring2Geo = new THREE.TorusGeometry(L.rOrbit2, 0.016 * S, 8, 28);
            const ring2Mesh = makeMesh('orbit_ring_secondary', ring2Geo, matBody);
            ring2Mesh.rotation.set(-0.46, 0.35, -0.32);
            ring2Mesh.userData.allowFloat = true;
            ring2Pivot.add(ring2Mesh);
            ring2Geo.dispose();

            for (const sgn of [-1, 1]) {
                const bead2 = makeMesh(`orbit_bead_2_${sgn > 0 ? 'a' : 'b'}`, beadGeo, matGlow, false);
                bead2.position.set(0, sgn * L.rOrbit2, 0);
                bead2.userData.allowFloat = true;
                ring2Mesh.add(bead2);
            }
        }
        beadGeo.dispose();
    }

    // Socket & Collider
    addSocket('label_anchor', animGroup, [0, L.iconY + (hasBackplate ? L.plateH * 0.5 : L.iconH * 0.5) + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_zigzag_bolt_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}