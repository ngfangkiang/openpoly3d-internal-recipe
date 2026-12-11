// Asset: crest_shield_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'crest_shield_icon',
    name: 'Crest Shield Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'security_badge', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'shield', 'crest', 'security', 'heraldry', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_aegis', options: ['royal_aegis', 'cyber_guard', 'emerald_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.28, step: 0.04 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Aegis Crest',
            values: { colorway: 'royal_aegis', accentColor: '', extrudeDepth: 0.20, hasCrownCrest: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Bastion Badge',
            values: { colorway: 'emerald_bastion', accentColor: '', extrudeDepth: 0.16, hasCrownCrest: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Sovereign Emblem',
            values: { colorway: 'royal_aegis', accentColor: '#FF9E2C', extrudeDepth: 0.28, hasCrownCrest: true, hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Cyber Shield',
            values: { colorway: 'cyber_guard', accentColor: '#00E5FF', extrudeDepth: 0.20, hasCrownCrest: true, hasOrbitRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Orbital Cyber Crest',
            values: { colorway: 'cyber_guard', accentColor: '#3FB950', extrudeDepth: 0.24, hasCrownCrest: false, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['padlock_security_icon', 'trophy_award_icon', 'crown_badge_icon', 'verified_check_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_aegis', 'cyber_guard', 'emerald_bastion'], 'royal_aegis');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.28, 0.20);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasCrownCrest, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        royal_aegis: {
            field: '#2F6FD6', metal: '#D4A24C', plinth: '#232730',
            velvet: '#7A2332', motifBg: '#1D4FA8', glow: '#FF9E2C', badgeText: 'AEGIS V1'
        },
        cyber_guard: {
            field: '#2C3A52', metal: '#B8C4D0', plinth: '#1E222B',
            velvet: '#1F4B6E', motifBg: '#1C2940', glow: '#00E5FF', badgeText: 'GUARD OS'
        },
        emerald_bastion: {
            field: '#2F7A52', metal: '#D4A24C', plinth: '#222A28',
            velvet: '#1F4D37', motifBg: '#205B3C', glow: '#3FB950', badgeText: 'VERIFIED'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_aegis;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH: 0.15 * S,
        plinthD: 0.54 * S,
        padH: 0.024 * S,
        stemH: 0.20 * S,
        shieldW: 0.72 * S,
        shieldH: 0.82 * S,
        shieldD: extrudeDepth * S,
        shieldCenterY: (0.15 + 0.024 + 0.16 + 0.41) * S,
        rCore: 0.105 * S,
        rOrbit: 0.50 * S,
        rRingTube: 0.020 * S,
        rRivet: 0.018 * S,
        rFinial: 0.024 * S
    });

    const matField = makeMat('mat_shield_field', 'primary_surface', {
        color: pal.field, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.65
    });
    const matMetal = makeMat('mat_shield_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_shield_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matVelvet = makeMat('mat_shield_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_shield_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_shield_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_aegis;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_field) matByName.mat_shield_field.color.set(p.field);
        if (matByName.mat_shield_metal) matByName.mat_shield_metal.color.set(p.metal);
        if (matByName.mat_shield_plinth) matByName.mat_shield_plinth.color.set(p.plinth);
        if (matByName.mat_shield_velvet) matByName.mat_shield_velvet.color.set(p.velvet);
        if (matByName.mat_shield_glow) {
            matByName.mat_shield_glow.color.set(g);
            setDayEmissive(matByName.mat_shield_glow, g, 0.35);
            setNightEmissive(matByName.mat_shield_glow, g, 1.50);
        }
    });

    // Plinth & Spec Plaque
    const plinth = markNamedPart(makeMesh(
        'crest_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const velvetPad = makeMesh(
        'crest_plinth_velvet',
        makeRoundedBox(L.plinthW * 0.86, L.padH, L.plinthD * 0.82, 0.012 * S, 2, roleProfile.smoothness),
        matVelvet
    );
    velvetPad.position.set(0, L.plinthH + L.padH * 0.5 - 0.004 * S, 0);
    animGroup.add(velvetPad);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`crest_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * L.plinthW * 0.40, 0.013 * S, sz * L.plinthD * 0.37);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
        'crest_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_crest_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(32, h * 0.28, 22, h * 0.44);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.badgeText, 76, h * 0.52, w - 104);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('crest_plaque_face', plaqueBezel, matPlaque, [0.29 * S, 0.066 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPort = makeMesh(
        'crest_plinth_rear_port',
        makeRecessedPanel(0.24 * S, 0.068 * S, 0.032 * S, 0.016 * S, 0.018 * S, 0.006 * S),
        matMetal
    );
    rearPort.rotation.y = Math.PI;
    rearPort.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rearPort);

    // Sculpted Display Stem (Watertight Lathe)
    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.088 * S, 0.035 * S],
        [0.056 * S, 0.095 * S],
        [0.062 * S, 0.165 * S],
        [0.086 * S, L.stemH],
        [0, L.stemH]
    ], 18);
    const stem = markNamedPart(makeMesh('crest_pedestal_stem', stemGeo, matMetal));
    stem.position.set(0, L.plinthH + L.padH - 0.014 * S, 0);
    animGroup.add(stem);

    const collarBot = makeMesh('crest_stem_collar_bot', makeRoundedBox(0.22 * S, 0.030 * S, 0.20 * S, 0.012 * S, 2, roleProfile.smoothness), matPlinth);
    collarBot.position.set(0, L.plinthH + L.padH + 0.008 * S, 0);
    const collarTop = makeMesh('crest_stem_collar_top', makeRoundedBox(0.18 * S, 0.032 * S, 0.16 * S, 0.012 * S, 2, roleProfile.smoothness), matPlinth);
    collarTop.position.set(0, L.plinthH + L.padH + L.stemH - 0.025 * S, 0);
    animGroup.add(collarBot, collarTop);

    // Hero Crest Shield Sandwich
    const hw = L.shieldW * 0.5;
    const hh = L.shieldH * 0.5;
    const shieldPts = [
        [0, -hh],
        [hw * 0.62, -hh * 0.58],
        [hw * 0.96, -hh * 0.02],
        [hw, hh * 0.72],
        [hw * 0.66, hh * 0.90],
        [0, hh],
        [-hw * 0.66, hh * 0.90],
        [-hw, hh * 0.72],
        [-hw * 0.96, -hh * 0.02],
        [-hw * 0.62, -hh * 0.58]
    ];
    const outerFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, L.shieldD, 0.026 * S, {
        bevelSegments: 3, cornerRadius: 0.035 * S, bevelDepth: 0.022 * S
    }));
    const shieldOuter = markNamedPart(makeMesh('crest_shield_frame', outerFrameGeo, matMetal));
    shieldOuter.position.set(0, L.shieldCenterY, 0);
    animGroup.add(shieldOuter);

    const innerPts = shieldPts.map(([x, y]) => [x * 0.80, y * 0.80]);
    const fieldDepth = L.shieldD * 0.42;
    const fieldGeo = makeBeveledExtrude(innerPts, fieldDepth, 0.016 * S, {
        bevelSegments: 2, cornerRadius: 0.026 * S, bevelDepth: 0.014 * S
    });
    const shieldField = markNamedPart(makeMesh('crest_shield_field', fieldGeo, matField));
    shieldField.position.set(0, L.shieldCenterY, L.shieldD * 0.5 - fieldDepth * 0.34);
    animGroup.add(shieldField);

    const matHeraldry = makeCanvasDecal('mat_crest_heraldry_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.motifBg, primaryColor: pal.metal, accentColor: glowHex, transparentBg: true
        });
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.34);
        ctx2d.lineTo(w * 0.50, h * 0.18);
        ctx2d.lineTo(w * 0.84, h * 0.34);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, transparent: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('crest_heraldry_face', shieldField, matHeraldry, [L.shieldW * 0.56, L.shieldH * 0.56], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Center Emblem Boss, Glass Lens & Articulated Core Pivot
    const frontFieldZ = L.shieldCenterY * 0 + (L.shieldD * 0.5 - fieldDepth * 0.34) + fieldDepth * 0.5 + 0.014 * S;
    const bossBezelGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.020 * S, 10, 24);
    const bossBezel = markNamedPart(makeMesh('crest_core_bezel', bossBezelGeo, matMetal));
    bossBezel.position.set(0, L.shieldCenterY + 0.02 * S, frontFieldZ + 0.008 * S);
    animGroup.add(bossBezel);
    bossBezelGeo.dispose();

    const prongGeo = makeRoundedBox(0.026 * S, 0.056 * S, 0.032 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const prong = makeMesh(`crest_core_prong_${i + 1}`, prongGeo, matMetal);
        prong.position.set(
            Math.cos(ang) * L.rCore * 1.18,
            L.shieldCenterY + 0.02 * S + Math.sin(ang) * L.rCore * 1.18,
            frontFieldZ + 0.016 * S
        );
        prong.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.shieldCenterY + 0.02 * S, frontFieldZ + 0.026 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.84, 0)));
    coreGemGeo.scale(0.90, 1.18, 0.62);
    corePivot.add(makeMesh('crest_core_gem', coreGemGeo, matGlow, false));

    const domeGeo = new THREE.SphereGeometry(L.rCore * 1.12, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5);
    domeGeo.rotateX(Math.PI * 0.5);
    domeGeo.scale(1, 1, 0.45);
    const glassDome = markNamedPart(makeMesh('crest_core_glass_dome', domeGeo, matGlass, false));
    glassDome.position.set(0, L.shieldCenterY + 0.02 * S, frontFieldZ + 0.018 * S);
    animGroup.add(glassDome);

    // 6 Chunky Heraldic Rim Rivets
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [-hw * 0.86, hh * 0.64], [hw * 0.86, hh * 0.64],
        [-hw * 0.84, -hh * 0.02], [hw * 0.84, -hh * 0.02],
        [-hw * 0.50, -hh * 0.56], [hw * 0.50, -hh * 0.56]
    ];
    for (const [idx, [rx, ry]] of rivetCoords.entries()) {
        const rivet = makeMesh(`crest_rim_rivet_${idx + 1}`, rivetGeo, matMetal);
        rivet.position.set(rx, L.shieldCenterY + ry, L.shieldD * 0.5 + 0.014 * S);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // Rear 3/4 Hardware Detail (Recessed Bay, Spine, Straps, Localized LED)
    const rearFaceZ = -L.shieldD * 0.5 - 0.016 * S;
    const rearVent = markNamedPart(makeMesh(
        'crest_rear_vent_bay',
        makeRecessedPanel(L.shieldW * 0.54, L.shieldH * 0.44, 0.042 * S, 0.028 * S, 0.024 * S, 0.008 * S),
        matPlinth
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.shieldCenterY + 0.03 * S, rearFaceZ + 0.010 * S);
    animGroup.add(rearVent);

    const rearSpine = makeMesh(
        'crest_rear_spine',
        makeRoundedBox(0.088 * S, L.shieldH * 0.66, 0.046 * S, 0.014 * S, 2, roleProfile.smoothness),
        matMetal
    );
    rearSpine.position.set(0, L.shieldCenterY - 0.04 * S, rearFaceZ - 0.006 * S);
    animGroup.add(rearSpine);

    const rearBarGeo = makeRoundedBox(L.shieldW * 0.48, 0.042 * S, 0.034 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const [idx, yOff] of [0.16 * S, -0.14 * S].entries()) {
        const bar = makeMesh(`crest_rear_brace_${idx + 1}`, rearBarGeo, matMetal);
        bar.position.set(0, L.shieldCenterY + yOff, rearFaceZ - 0.008 * S);
        animGroup.add(bar);
    }
    rearBarGeo.dispose();

    const rearLed = makeMesh(
        'crest_rear_status_led',
        makeRoundedBox(0.14 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, roleProfile.smoothness),
        matGlow,
        false
    );
    rearLed.position.set(0, L.shieldCenterY + 0.25 * S, rearFaceZ - 0.012 * S);
    animGroup.add(rearLed);

    // Optional Structure 1: Top Heraldic Crown & Twin Winged Side Flourishes
    if (hasCrownCrest) {
        const crownBaseY = L.shieldCenterY + hh - 0.025 * S;
        const crownPts = [
            [-0.17 * S, 0],
            [0.17 * S, 0],
            [0.21 * S, 0.14 * S],
            [0.09 * S, 0.075 * S],
            [0, 0.185 * S],
            [-0.09 * S, 0.075 * S],
            [-0.21 * S, 0.14 * S]
        ];
        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.078 * S, 0.014 * S, {
            bevelSegments: 2, cornerRadius: 0.014 * S, bevelDepth: 0.012 * S
        }));
        const crownMesh = markNamedPart(makeMesh('crest_top_crown', crownGeo, matMetal));
        crownMesh.position.set(0, crownBaseY, 0);
        animGroup.add(crownMesh);

        const finialGeo = new THREE.SphereGeometry(L.rFinial, 10, 8);
        const finialPts = [[0, 0.20 * S], [-0.20 * S, 0.155 * S], [0.20 * S, 0.155 * S]];
        for (const [idx, [fx, fy]] of finialPts.entries()) {
            const finial = makeMesh(`crest_crown_finial_${idx + 1}`, finialGeo, idx === 0 ? matGlow : matMetal, idx !== 0);
            finial.position.set(fx, crownBaseY + fy, 0);
            animGroup.add(finial);
        }
        finialGeo.dispose();

        const wingPts = [
            [0, -0.06 * S],
            [0.15 * S, 0.02 * S],
            [0.21 * S, 0.15 * S],
            [0.10 * S, 0.17 * S],
            [-0.02 * S, 0.08 * S]
        ];
        for (const sx of [-1, 1]) {
            const pts = sx > 0 ? wingPts : wingPts.map(([x, y]) => [-x, y]).reverse();
            const wingMainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.056 * S, 0.012 * S, {
                bevelSegments: 2, cornerRadius: 0.014 * S, bevelDepth: 0.010 * S
            }));
            const wingMain = markNamedPart(makeMesh(`crest_side_wing_${sx > 0 ? 'l' : 'r'}`, wingMainGeo, matMetal));
            wingMain.position.set(sx * (hw - 0.025 * S), L.shieldCenterY + 0.14 * S, -0.01 * S);
            animGroup.add(wingMain);

            const wingSub = makeMesh(
                `crest_side_wing_accent_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.11 * S, 0.042 * S, 0.044 * S, 0.012 * S, 2, roleProfile.smoothness),
                matField
            );
            wingSub.position.set(sx * (hw + 0.055 * S), L.shieldCenterY + 0.07 * S, 0);
            wingSub.rotation.z = sx * 0.42;
            animGroup.add(wingSub);
        }
    }

    // Optional Structure 2: Orbiting Halo Ring & Sentinel Nodes
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.shieldCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringTiltGroup = new THREE.Group();
        ringTiltGroup.name = 'crest_orbit_tilt_offset';
        ringTiltGroup.rotation.set(0.42, 0, 0.24);
        ringPivot.add(ringTiltGroup);

        const ringGeo = new THREE.TorusGeometry(L.rOrbit, L.rRingTube, 10, 32);
        ringTiltGroup.add(makeMesh('crest_orbit_ring', ringGeo, matMetal));
        ringGeo.dispose();

        const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
        for (const [idx, sx] of [-1, 1].entries()) {
            const orb = makeMesh(`crest_orbit_node_${idx + 1}`, orbGeo, matGlow, false);
            orb.position.set(sx * L.rOrbit, 0, 0);
            ringTiltGroup.add(orb);
        }
        orbGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.shieldCenterY + hh + (hasCrownCrest ? 0.28 : 0.14) * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_crest_shield_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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