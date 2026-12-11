// Asset: omnidirectional_lavalier_mic | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade omnidirectional condenser lavalier microphone with articulated lapel clip,
// interchangeable windscreen system, inline mute pod, and coiled 3.5mm gold-plated TRS plug.

export const meta = {
    id: 'omnidirectional_lavalier_mic',
    name: 'Omnidirectional Lavalier Mic',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'audio_capture', 'clip_on_mic'],
    sceneTags: ['lavalier', 'microphone', 'omnidirectional', 'audio', 'broadcast', 'product', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_obsidian', options: ['studio_obsidian', 'broadcast_titanium', 'creator_pearl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        capsuleScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        windscreenType: { type: 'select', group: 'structure', default: 'foam_cap', options: ['bare_grille', 'foam_cap', 'deadcat_fur'] },
        hasCoiledCable: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Studio Foam Edition',
            values: { colorway: 'studio_obsidian', accentColor: '', capsuleScale: 1.0, windscreenType: 'foam_cap', hasCoiledCable: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Grille Compact',
            values: { colorway: 'broadcast_titanium', accentColor: '', capsuleScale: 0.85, windscreenType: 'bare_grille', hasCoiledCable: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Outdoor Deadcat Kit',
            values: { colorway: 'studio_obsidian', accentColor: '#FF9E2C', capsuleScale: 1.15, windscreenType: 'deadcat_fur', hasCoiledCable: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'On-Air Broadcast Live',
            values: { colorway: 'studio_obsidian', accentColor: '#00E5FF', capsuleScale: 1.05, windscreenType: 'foam_cap', hasCoiledCable: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Pearl Studio Condenser',
            values: { colorway: 'creator_pearl', accentColor: '#FF3B6B', capsuleScale: 1.1, windscreenType: 'bare_grille', hasCoiledCable: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['wireless_lavalier_transmitter', 'studio_condenser_mic', 'podcast_audio_interface', 'desktop_boom_arm_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_obsidian', 'broadcast_titanium', 'creator_pearl'], 'studio_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capsuleScale = clamp(options.capsuleScale, 0.85, 1.2, 1.0);
    const windscreenType = pick(options.windscreenType, ['bare_grille', 'foam_cap', 'deadcat_fur'], 'foam_cap');
    const hasCoiledCable = options.hasCoiledCable !== undefined ? Boolean(options.hasCoiledCable) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, capsuleScale, windscreenType, hasCoiledCable, nightMode, scale: S });

    const PALETTES = {
        studio_obsidian: {
            body: '#2C323B',
            metal: '#A6B2BF',
            brass: '#D4A24C',
            plinth: '#232830',
            foam: '#353A44',
            fur: '#9AA2AE',
            cable: '#252A33',
            glow: '#00E5FF'
        },
        broadcast_titanium: {
            body: '#5E6875',
            metal: '#C4CFD9',
            brass: '#CFA052',
            plinth: '#2A303A',
            foam: '#3E444F',
            fur: '#AEB5BE',
            cable: '#2C313A',
            glow: '#3FB950'
        },
        creator_pearl: {
            body: '#EAEFF4',
            metal: '#B6C2CE',
            brass: '#D8A956',
            plinth: '#2E3440',
            foam: '#49505C',
            fur: '#DCD6CE',
            cable: '#363C47',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.13 * S,
        plinthD: 0.62 * S,
        plinthStepW: 0.70 * S,
        plinthStepH: 0.026 * S,
        plinthStepD: 0.54 * S,
        deckY: 0.156 * S,
        micCenterX: -0.04 * S,
        micCenterZ: 0.02 * S,
        micBaseY: 0.42 * S,
        barrelH: 0.28 * S,
        rBarrel: 0.068 * S,
        rNeck: 0.052 * S,
        neckH: 0.065 * S,
        rCapsule: 0.072 * S * capsuleScale,
        capsuleH: 0.175 * S * capsuleScale,
        rFoam: 0.118 * S * capsuleScale,
        foamH: 0.245 * S * capsuleScale,
        rCable: 0.015 * S,
        rPlug: 0.032 * S,
        plugDockX: 0.21 * S,
        plugDockZ: 0.06 * S,
        podX: -0.22 * S,
        podZ: -0.06 * S
    });

    const matBody = makeMat('mat_lav_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.24, hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matKnurl = makeMat('mat_lav_knurl', 'secondary_trim', {
        color: pal.body, roughness: 0.48, metalness: 0.38, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_lav_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_lav_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matPlinth = makeMat('mat_lav_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matFoam = makeMat('mat_lav_foam', 'cloth_accent', {
        color: pal.foam, roughness: 0.90, metalness: 0.01, microKind: 'cork'
    });
    const matFur = makeMat('mat_lav_fur', 'cloth_accent', {
        color: pal.fur, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCable = makeMat('mat_lav_cable', 'secondary_trim', {
        color: pal.cable, roughness: 0.74, metalness: 0.04, microKind: 'rubber'
    });
    const matLens = makeMat('mat_lav_lens', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_lav_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lav_body) matByName.mat_lav_body.color.set(p.body);
        if (matByName.mat_lav_knurl) matByName.mat_lav_knurl.color.set(p.body);
        if (matByName.mat_lav_metal) matByName.mat_lav_metal.color.set(p.metal);
        if (matByName.mat_lav_brass) matByName.mat_lav_brass.color.set(p.brass);
        if (matByName.mat_lav_plinth) matByName.mat_lav_plinth.color.set(p.plinth);
        if (matByName.mat_lav_foam) matByName.mat_lav_foam.color.set(p.foam);
        if (matByName.mat_lav_fur) matByName.mat_lav_fur.color.set(p.fur);
        if (matByName.mat_lav_cable) matByName.mat_lav_cable.color.set(p.cable);
        if (matByName.mat_lav_glow) {
            matByName.mat_lav_glow.color.set(g);
            setDayEmissive(matByName.mat_lav_glow, g, 0.32);
            setNightEmissive(matByName.mat_lav_glow, g, 1.55);
        }
    });

    // 1. Studio Display Plinth & Spec Plaque
    const plinth = markNamedPart(makeMesh(
        'lav_showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthStep = makeMesh(
        'lav_plinth_top_deck',
        makeRoundedBox(L.plinthStepW, L.plinthStepH, L.plinthStepD, 0.012 * S, 2, 2.5),
        matMetal
    );
    plinthStep.position.set(0, L.plinthH + L.plinthStepH * 0.5 - 0.004 * S, 0);
    animGroup.add(plinthStep);

    const footGeo = makeRoundedBox(0.105 * S, 0.024 * S, 0.105 * S, 0.009 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`lav_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const rearRecess = makeMesh(
        'lav_plinth_rear_bay',
        makeRecessedPanel(L.plinthW * 0.52, L.plinthH * 0.56, 0.032 * S, 0.018 * S, 0.018 * S, 0.005 * S),
        matBody
    );
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(rearRecess);

    const plaqueHousing = markNamedPart(makeMesh(
        'lav_spec_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.092 * S, 0.038 * S, 0.010 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_lav_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);

        // Omnidirectional 360 polar pattern circle glyph
        const cx = 74;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#556070';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 46, cy);
        ctx2d.lineTo(cx + 46, cy);
        ctx2d.moveTo(cx, cy - 46);
        ctx2d.lineTo(cx, cy + 46);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 29, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 6, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.fillText('OMNI LAV-1 PRO', 136, 68, w - 160);
        ctx2d.fillStyle = '#AAB6C5';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('360° CONDENSER · 20Hz-20kHz', 136, 114, w - 160);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('lav_spec_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Sculpted Display Stand Riser
    const standBase = markNamedPart(makeMesh(
        'lav_stand_base',
        makeLatheProfile([
            [0, 0],
            [0.125 * S, 0],
            [0.125 * S, 0.018 * S],
            [0.095 * S, 0.036 * S],
            [0.058 * S, 0.044 * S],
            [0, 0.044 * S]
        ], 20),
        matBody
    ));
    standBase.position.set(L.micCenterX, L.deckY - 0.008 * S, L.micCenterZ - 0.13 * S);
    animGroup.add(standBase);

    const standNeck = makeMesh(
        'lav_stand_neck',
        makeTaperedTube([
            [L.micCenterX, L.deckY + 0.025 * S, L.micCenterZ - 0.13 * S],
            [L.micCenterX, L.micBaseY - 0.04 * S, L.micCenterZ - 0.14 * S],
            [L.micCenterX, L.micBaseY + 0.08 * S, L.micCenterZ - 0.095 * S],
            [L.micCenterX, L.micBaseY + 0.12 * S, L.micCenterZ - 0.04 * S]
        ], [0.028 * S, 0.024 * S, 0.022 * S, 0.020 * S], 18, 12),
        matMetal
    );
    animGroup.add(standNeck);

    const standYoke = makeMesh(
        'lav_stand_yoke',
        makeRoundedBox(L.rBarrel * 2.15, 0.056 * S, 0.075 * S, 0.014 * S, 2, 2.5),
        matBody
    );
    standYoke.position.set(L.micCenterX, L.micBaseY + 0.12 * S, L.micCenterZ - 0.025 * S);
    animGroup.add(standYoke);

    // 3. Hero Omnidirectional Lavalier Mic Barrel & Acoustic Capsule
    const micBodyY0 = L.micBaseY;
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.72, 0],
        [L.rBarrel * 0.94, 0.022 * S],
        [L.rBarrel, 0.045 * S],
        [L.rBarrel, L.barrelH - 0.045 * S],
        [L.rBarrel * 0.92, L.barrelH - 0.015 * S],
        [L.rNeck, L.barrelH],
        [0, L.barrelH]
    ], 24);
    const micBarrel = markNamedPart(makeMesh('lav_mic_barrel', barrelGeo, matBody));
    micBarrel.position.set(L.micCenterX, micBodyY0, L.micCenterZ);
    animGroup.add(micBarrel);

    const knurlGrip = makeMesh(
        'lav_barrel_knurl_band',
        makeLatheProfile([
            [0, 0],
            [L.rBarrel * 1.045, 0],
            [L.rBarrel * 1.045, 0.088 * S],
            [0, 0.088 * S]
        ], 24),
        matKnurl
    );
    knurlGrip.position.set(L.micCenterX, micBodyY0 + 0.055 * S, L.micCenterZ);
    animGroup.add(knurlGrip);

    const brassTrimLower = makeMesh(
        'lav_brass_trim_lower',
        makeLatheProfile([
            [0, 0],
            [L.rBarrel * 1.055, 0],
            [L.rBarrel * 1.055, 0.016 * S],
            [0, 0.016 * S]
        ], 24),
        matBrass
    );
    brassTrimLower.position.set(L.micCenterX, micBodyY0 + 0.036 * S, L.micCenterZ);
    animGroup.add(brassTrimLower);

    const neckY0 = micBodyY0 + L.barrelH - 0.008 * S;
    const micNeck = makeMesh(
        'lav_acoustic_neck',
        makeLatheProfile([
            [0, 0],
            [L.rNeck, 0],
            [L.rNeck * 0.88, L.neckH * 0.35],
            [L.rNeck * 0.88, L.neckH * 0.72],
            [L.rCapsule * 0.96, L.neckH],
            [0, L.neckH]
        ], 24),
        matMetal
    );
    micNeck.position.set(L.micCenterX, neckY0, L.micCenterZ);
    animGroup.add(micNeck);

    // Core Pivot: Recessed On-Air Omnidirectional LED Status Ring
    const ledRingY = neckY0 + L.neckH * 0.54;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.micCenterX, ledRingY, L.micCenterZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ledRingGeo = new THREE.TorusGeometry(L.rNeck * 0.96, 0.009 * S, 10, 24);
    const ledRingMesh = makeMesh('lav_onair_led_ring', ledRingGeo, matGlow, false);
    ledRingMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(ledRingMesh);
    ledRingGeo.dispose();

    const ledLensGeo = new THREE.TorusGeometry(L.rNeck * 1.02, 0.012 * S, 10, 24);
    const ledLensMesh = makeMesh('lav_onair_led_lens', ledLensGeo, matLens, false);
    ledLensMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(ledLensMesh);
    ledLensGeo.dispose();

    // Precision Condenser Capsule Head (always built; exposed in bare_grille or core under windscreen)
    const capsuleY0 = neckY0 + L.neckH - 0.008 * S;
    const capsuleCore = markNamedPart(makeMesh(
        'lav_capsule_head',
        makeLatheProfile([
            [0, 0],
            [L.rCapsule * 0.92, 0],
            [L.rCapsule, L.capsuleH * 0.16],
            [L.rCapsule, L.capsuleH * 0.72],
            [L.rCapsule * 0.84, L.capsuleH * 0.90],
            [L.rCapsule * 0.48, L.capsuleH],
            [0, L.capsuleH]
        ], 24),
        matBody
    ));
    capsuleCore.position.set(L.micCenterX, capsuleY0, L.micCenterZ);
    animGroup.add(capsuleCore);

    // Acoustic Omnidirectional Grille Rings & Top Crown
    const grilleRingGeo = new THREE.TorusGeometry(L.rCapsule * 1.01, 0.0075 * S * capsuleScale, 8, 24);
    for (let i = 0; i < 4; i++) {
        const ring = makeMesh(`lav_grille_ring_${i + 1}`, grilleRingGeo, i === 0 ? matBrass : matMetal);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(L.micCenterX, capsuleY0 + L.capsuleH * (0.20 + i * 0.175), L.micCenterZ);
        animGroup.add(ring);
    }
    grilleRingGeo.dispose();

    const topCap = makeMesh(
        'lav_capsule_omni_cap',
        makeLatheProfile([
            [0, 0],
            [L.rCapsule * 0.72, 0],
            [L.rCapsule * 0.64, 0.018 * S * capsuleScale],
            [L.rCapsule * 0.34, 0.026 * S * capsuleScale],
            [0, 0.028 * S * capsuleScale]
        ], 20),
        matBrass
    );
    topCap.position.set(L.micCenterX, capsuleY0 + L.capsuleH - 0.008 * S, L.micCenterZ);
    animGroup.add(topCap);

    // 4. Interchangeable Windscreen Structure Knob
    let topTipY = capsuleY0 + L.capsuleH + 0.022 * S * capsuleScale;

    if (windscreenType === 'foam_cap') {
        const foamY0 = capsuleY0 - 0.014 * S;
        const foamWindscreen = markNamedPart(makeMesh(
            'lav_foam_windscreen',
            makeLatheProfile([
                [0, 0],
                [L.rCapsule * 0.96, 0],
                [L.rFoam * 0.92, L.foamH * 0.10],
                [L.rFoam, L.foamH * 0.36],
                [L.rFoam * 0.98, L.foamH * 0.66],
                [L.rFoam * 0.78, L.foamH * 0.88],
                [L.rFoam * 0.42, L.foamH * 0.97],
                [0, L.foamH]
            ], 24),
            matFoam
        ));
        foamWindscreen.position.set(L.micCenterX, foamY0, L.micCenterZ);
        animGroup.add(foamWindscreen);

        const foamCuff = makeMesh(
            'lav_foam_base_lip',
            new THREE.TorusGeometry(L.rFoam * 0.86, 0.014 * S * capsuleScale, 10, 24),
            matBody
        );
        foamCuff.rotation.x = Math.PI * 0.5;
        foamCuff.position.set(L.micCenterX, foamY0 + 0.018 * S * capsuleScale, L.micCenterZ);
        animGroup.add(foamCuff);
        topTipY = foamY0 + L.foamH;
    } else if (windscreenType === 'deadcat_fur') {
        const furY0 = capsuleY0 - 0.018 * S;
        const furCenterY = furY0 + L.foamH * 0.54;
        const deadcatCore = markNamedPart(makeMesh(
            'lav_deadcat_core',
            makeSmoothBlob(L.rFoam * 1.18, { wSeg: 18, hSeg: 14, amp: 0.14, freq: 3.4, scaleX: 1.04, scaleY: 1.14, scaleZ: 1.04, seed: 42 }),
            matFur
        ));
        deadcatCore.position.set(L.micCenterX, furCenterY, L.micCenterZ);
        animGroup.add(deadcatCore);

        const tuftGeo = makeSmoothBlob(L.rFoam * 0.56, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.8, scaleX: 1.0, scaleY: 1.25, scaleZ: 0.92, seed: 77 });
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const elev = (i % 2 === 0 ? 0.025 : -0.025) * S * capsuleScale;
            const tuft = makeMesh(`lav_deadcat_tuft_${i + 1}`, tuftGeo, matFur);
            tuft.position.set(
                L.micCenterX + Math.cos(ang) * L.rFoam * 0.78,
                furCenterY + elev,
                L.micCenterZ + Math.sin(ang) * L.rFoam * 0.78
            );
            tuft.rotation.set((rand() - 0.5) * 0.45, -ang, (rand() - 0.5) * 0.45);
            animGroup.add(tuft);
        }
        tuftGeo.dispose();

        const deadcatCollar = makeMesh(
            'lav_deadcat_elastic_collar',
            makeLatheProfile([
                [0, 0],
                [L.rCapsule * 1.18, 0],
                [L.rCapsule * 1.22, 0.028 * S * capsuleScale],
                [L.rCapsule * 1.08, 0.044 * S * capsuleScale],
                [0, 0.044 * S * capsuleScale]
            ], 20),
            matCable
        );
        deadcatCollar.position.set(L.micCenterX, furY0, L.micCenterZ);
        animGroup.add(deadcatCollar);
        topTipY = furCenterY + L.rFoam * 1.36;
    }

    // 5. Articulated Alligator Lapel Clip (Mounted on +X Side of Mic Barrel)
    const clipY = micBodyY0 + L.barrelH * 0.58;
    const swivelCollar = markNamedPart(makeMesh(
        'lav_clip_swivel_collar',
        makeLatheProfile([
            [0, 0],
            [L.rBarrel * 1.18, 0],
            [L.rBarrel * 1.22, 0.024 * S],
            [L.rBarrel * 1.22, 0.052 * S],
            [L.rBarrel * 1.16, 0.068 * S],
            [0, 0.068 * S]
        ], 20),
        matMetal
    ));
    swivelCollar.position.set(L.micCenterX, clipY - 0.034 * S, L.micCenterZ);
    animGroup.add(swivelCollar);

    const clipNeckX = L.micCenterX + L.rBarrel * 1.48;
    const clipBridge = makeStrutBetween(
        'lav_clip_swivel_bridge',
        [L.micCenterX + L.rBarrel * 0.95, clipY, L.micCenterZ],
        [clipNeckX + 0.015 * S, clipY, L.micCenterZ],
        [0.020 * S, 0.018 * S],
        matMetal,
        { embed: 0.010 * S, parent: animGroup }
    );
    void clipBridge;

    // Stationary lower jaw + rear thumb paddle
    const jawProfile = [
        [-0.012 * S, -0.105 * S],
        [0.016 * S, -0.105 * S],
        [0.024 * S, -0.055 * S],
        [0.014 * S, 0.020 * S],
        [0.028 * S, 0.095 * S],
        [0.008 * S, 0.112 * S],
        [-0.010 * S, 0.098 * S],
        [-0.008 * S, -0.045 * S]
    ];
    const clipFixedJaw = markNamedPart(makeMesh(
        'lav_clip_fixed_jaw',
        makeBeveledExtrude(jawProfile, 0.052 * S, 0.005 * S, { bevelSegments: 2, cornerRadius: 0.004 * S }),
        matMetal
    ));
    clipFixedJaw.position.set(clipNeckX, clipY, L.micCenterZ);
    animGroup.add(clipFixedJaw);

    // Articulated outer jaw pivot
    const clipJawPivot = markNamedPart(mountPivotAtLocal('clip_jaw_pivot', animGroup, [clipNeckX + 0.024 * S, clipY, L.micCenterZ], {
        role: 'clip_hinge', order: 'XYZ', axes: ['z'], limitsDeg: { z: [0, 26] }
    }));

    const outerJawProfile = [
        [0.0, -0.102 * S],
        [0.024 * S, -0.095 * S],
        [0.028 * S, -0.015 * S],
        [0.042 * S, 0.092 * S],
        [0.018 * S, 0.108 * S],
        [0.004 * S, 0.022 * S],
        [0.004 * S, -0.052 * S]
    ];
    const clipOuterJaw = makeMesh(
        'lav_clip_moving_jaw',
        makeBeveledExtrude(outerJawProfile, 0.048 * S, 0.005 * S, { bevelSegments: 2, cornerRadius: 0.004 * S }),
        matMetal
    );
    clipOuterJaw.position.set(0.004 * S, 0, 0);
    clipJawPivot.add(clipOuterJaw);

    const springPin = makeMesh(
        'lav_clip_hinge_pin',
        new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.068 * S, 12),
        matBrass
    );
    springPin.rotation.x = Math.PI * 0.5;
    clipJawPivot.add(springPin);

    // 6. Strain-Relief Boot, Coiled Cable, Inline Mute Pod & 3.5mm TRS Plug
    const bootGeo = makeLatheProfile([
        [0, 0],
        [L.rCable * 1.45, 0],
        [L.rCable * 1.85, 0.032 * S],
        [L.rBarrel * 0.62, 0.078 * S],
        [L.rBarrel * 0.72, 0.096 * S],
        [0, 0.096 * S]
    ], 18);
    const strainBoot = markNamedPart(makeMesh('lav_strain_relief_boot', bootGeo, matCable));
    strainBoot.position.set(L.micCenterX, micBodyY0 - 0.088 * S, L.micCenterZ);
    animGroup.add(strainBoot);

    if (hasCoiledCable) {
        const cableMesh = markNamedPart(makeMesh(
            'lav_coiled_audio_cable',
            makeTaperedTube([
                [L.micCenterX, micBodyY0 - 0.082 * S, L.micCenterZ],
                [L.micCenterX, L.deckY + 0.12 * S, L.micCenterZ + 0.04 * S],
                [L.micCenterX - 0.12 * S, L.deckY + 0.018 * S, L.micCenterZ + 0.13 * S],
                [L.podX, L.deckY + 0.022 * S, L.podZ + 0.05 * S],
                [L.podX - 0.02 * S, L.deckY + 0.016 * S, L.podZ - 0.11 * S],
                [0.02 * S, L.deckY + 0.016 * S, -0.18 * S],
                [0.24 * S, L.deckY + 0.016 * S, -0.13 * S],
                [L.plugDockX + 0.04 * S, L.deckY + 0.024 * S, L.plugDockZ - 0.07 * S],
                [L.plugDockX, L.deckY + 0.036 * S, L.plugDockZ]
            ], L.rCable, 48, 10),
            matCable
        ));
        animGroup.add(cableMesh);

        // Inline Mute / Gain Control Pod resting on left plinth deck
        const inlinePod = markNamedPart(makeMesh(
            'lav_inline_control_pod',
            makeRoundedBox(0.115 * S, 0.052 * S, 0.185 * S, 0.014 * S, 2, 2.5),
            matBody
        ));
        inlinePod.position.set(L.podX, L.deckY + 0.024 * S, L.podZ);
        animGroup.add(inlinePod);

        const podSwitchWell = makeMesh(
            'lav_pod_switch_recess',
            makeRecessedPanel(0.056 * S, 0.024 * S, 0.092 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' }),
            matPlinth
        );
        podSwitchWell.position.set(L.podX, L.deckY + 0.048 * S, L.podZ + 0.012 * S);
        animGroup.add(podSwitchWell);

        const podSlider = makeMesh(
            'lav_pod_mute_slider',
            makeRoundedBox(0.032 * S, 0.022 * S, 0.038 * S, 0.006 * S, 2, 2.4),
            matBrass
        );
        podSlider.position.set(L.podX, L.deckY + 0.056 * S, L.podZ + 0.026 * S);
        animGroup.add(podSlider);

        const podLed = makeMesh(
            'lav_pod_status_led',
            new THREE.SphereGeometry(0.010 * S, 10, 8),
            matGlow,
            false
        );
        podLed.position.set(L.podX, L.deckY + 0.050 * S, L.podZ - 0.058 * S);
        animGroup.add(podLed);

        // 3.5mm Gold-Plated TRS Plug Docked on Right Plinth Deck
        const plugDock = makeMesh(
            'lav_trs_plug_dock',
            makeRoundedBox(0.115 * S, 0.042 * S, 0.125 * S, 0.012 * S, 2, 2.5),
            matBody
        );
        plugDock.position.set(L.plugDockX, L.deckY + 0.018 * S, L.plugDockZ + 0.02 * S);
        animGroup.add(plugDock);

        const trsBarrel = markNamedPart(makeMesh(
            'lav_trs_plug_barrel',
            makeLatheProfile([
                [0, 0],
                [L.rPlug * 0.72, 0],
                [L.rPlug, 0.024 * S],
                [L.rPlug, 0.115 * S],
                [L.rPlug * 0.84, 0.132 * S],
                [0, 0.132 * S]
            ], 20),
            matKnurl
        ));
        trsBarrel.position.set(L.plugDockX, L.deckY + 0.032 * S, L.plugDockZ + 0.02 * S);
        animGroup.add(trsBarrel);

        const trsShaft = markNamedPart(makeMesh(
            'lav_trs_gold_shaft',
            makeLatheProfile([
                [0, 0],
                [L.rPlug * 0.42, 0],
                [L.rPlug * 0.42, 0.095 * S],
                [L.rPlug * 0.34, 0.105 * S],
                [L.rPlug * 0.44, 0.122 * S],
                [L.rPlug * 0.24, 0.140 * S],
                [0, 0.145 * S]
            ], 18),
            matBrass
        ));
        trsShaft.position.set(L.plugDockX, L.deckY + 0.156 * S, L.plugDockZ + 0.02 * S);
        animGroup.add(trsShaft);

        const insRingGeo = new THREE.TorusGeometry(L.rPlug * 0.425, 0.0045 * S, 8, 18);
        for (const dy of [0.042 * S, 0.082 * S]) {
            const ins = makeMesh(`lav_trs_insulator_${dy > 0.06 * S ? 'top' : 'bot'}`, insRingGeo, matCable);
            ins.rotation.x = Math.PI * 0.5;
            ins.position.set(L.plugDockX, L.deckY + 0.156 * S + dy, L.plugDockZ + 0.02 * S);
            animGroup.add(ins);
        }
        insRingGeo.dispose();
    } else {
        // Compact wireless base cap when cable is omitted
        const wirelessCap = markNamedPart(makeMesh(
            'lav_compact_usbc_cap',
            makeLatheProfile([
                [0, 0],
                [L.rBarrel * 0.58, 0],
                [L.rBarrel * 0.74, 0.020 * S],
                [L.rBarrel * 0.74, 0.048 * S],
                [0, 0.048 * S]
            ], 18),
            matBrass
        ));
        wirelessCap.position.set(L.micCenterX, micBodyY0 - 0.122 * S, L.micCenterZ);
        animGroup.add(wirelessCap);
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('label_anchor', animGroup, [L.micCenterX, topTipY + 0.12 * S, L.micCenterZ], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('audio_port', animGroup, [L.micCenterX, micBodyY0 - 0.088 * S, L.micCenterZ], [Math.PI, 0, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider(animGroup, { name: 'col_lavalier_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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