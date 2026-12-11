// Asset: mandolin_teardrop | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Teardrop A-style archtop mandolin resting on a folding wooden A-frame stage stand.
// Includes carved archtop soundboard/back, 8 paired strings, brass hardware, optional pickguard & clip-on OLED tuner.

export const meta = {
    id: 'mandolin_teardrop',
    name: 'Teardrop A-Style Mandolin',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['music_instrument', 'stage_display', 'handheld_prop'],
    sceneTags: ['mandolin', 'instrument', 'music', 'stage', 'folk', 'acoustic', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunburst_amber', options: ['sunburst_amber', 'vintage_mahogany', 'midnight_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.86, max: 1.14, step: 0.07 },
        hasPickguard: { type: 'boolean', group: 'structure', default: true },
        hasHeadstockTuner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunburst Concert Mandolin', values: { colorway: 'sunburst_amber', accentColor: '', bodyFullness: 1.0, hasPickguard: true, hasHeadstockTuner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Parlor Acoustic Bare', values: { colorway: 'vintage_mahogany', accentColor: '', bodyFullness: 0.86, hasPickguard: false, hasHeadstockTuner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Full-Body Folk Stage', values: { colorway: 'sunburst_amber', accentColor: '#FF9E2C', bodyFullness: 1.14, hasPickguard: true, hasHeadstockTuner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Backstage Glow', values: { colorway: 'midnight_ebony', accentColor: '#00E5FF', bodyFullness: 1.07, hasPickguard: true, hasHeadstockTuner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vintage Open Soundboard', values: { colorway: 'vintage_mahogany', accentColor: '#FF9E2C', bodyFullness: 0.93, hasPickguard: false, hasHeadstockTuner: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['acoustic_stage_amplifier', 'wooden_music_stand', 'vintage_vocal_microphone', 'folksinger_stage_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunburst_amber', 'vintage_mahogany', 'midnight_ebony'], 'sunburst_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyFullness = clamp(options.bodyFullness, 0.86, 1.14, 1.0);
    const hasPickguard = options.hasPickguard !== undefined ? Boolean(options.hasPickguard) : true;
    const hasHeadstockTuner = options.hasHeadstockTuner !== undefined ? Boolean(options.hasHeadstockTuner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyFullness, hasPickguard, hasHeadstockTuner, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunburst_amber: {
            top: '#C97A2B', body: '#6E3618', ebony: '#241D1B', binding: '#F5EAD6',
            guard: '#5A2212', brass: '#D6A44B', stand: '#5C3A21', rubber: '#262930', glow: '#00E5FF'
        },
        vintage_mahogany: {
            top: '#8F4A24', body: '#5A2C16', ebony: '#201A18', binding: '#EFE2C8',
            guard: '#3A1C12', brass: '#C89844', stand: '#4D3220', rubber: '#282C33', glow: '#FF9E2C'
        },
        midnight_ebony: {
            top: '#2C323D', body: '#1E222B', ebony: '#16181E', binding: '#DCE3EC',
            guard: '#6B2230', brass: '#C2CDD8', stand: '#323742', rubber: '#1C1F26', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunburst_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tiltRad = 0.18;
    const L = strictLayout({
        S, bodyFullness, tiltRad,
        bodyW: 0.275 * bodyFullness * S,
        bodyH: 0.335 * S,
        bodyD: 0.056 * bodyFullness * S,
        bodyCenterY: 0.262 * S,
        bodyCenterZ: 0.032 * S,
        neckLen: 0.235 * S,
        neckBaseY: 0.165 * S,
        headLen: 0.138 * S,
        headTiltRad: 0.20,
        rSoundhole: 0.036 * bodyFullness * S,
        standW: 0.24 * bodyFullness * S,
        standH: 0.42 * S,
        standD: 0.26 * S,
        cradleY: 0.098 * S,
        rFoot: 0.015 * S,
        rString: 0.0014 * S
    });

    const matTop = makeMat('mat_mandolin_top', 'wood_natural', {
        color: pal.top, roughness: 0.36, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.24
    });
    const matBody = makeMat('mat_mandolin_body', 'wood_natural', {
        color: pal.body, roughness: 0.46, metalness: 0.03, clearcoat: 0.22, clearcoatRoughness: 0.32
    });
    const matEbony = makeMat('mat_mandolin_ebony', 'secondary_trim', {
        color: pal.ebony, roughness: 0.68, metalness: 0.02, microKind: 'wood'
    });
    const matBinding = makeMat('mat_mandolin_binding', 'primary_surface', {
        color: pal.binding, roughness: 0.40, metalness: 0.04
    });
    const matGuard = makeMat('mat_mandolin_guard', 'cloth_accent', {
        color: pal.guard, roughness: 0.22, metalness: 0.06, clearcoat: 0.45, clearcoatRoughness: 0.16
    });
    const matBrass = makeMat('mat_mandolin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStrings = makeMat('mat_mandolin_strings', 'metal_hardware', {
        color: '#E0C68A', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matStand = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.stand, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSoundholeDark = makeMat('mat_soundhole_cavity', 'secondary_trim', {
        color: '#120C0A', roughness: 0.92, metalness: 0.0
    });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matLabelDecal = makeCanvasDecal('mat_soundhole_label', (ctx, w, h) => {
        ctx.fillStyle = '#EFE3C6';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6B4226';
        ctx.lineWidth = w * 0.03;
        ctx.stroke();
        ctx.fillStyle = '#3B2314';
        ctx.font = `bold ${Math.round(w * 0.14)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.fillText('A-STYLE', w * 0.5, h * 0.46, w * 0.72);
        ctx.font = `${Math.round(w * 0.10)}px Georgia, serif`;
        ctx.fillText('LUTHIER 1924', w * 0.5, h * 0.64, w * 0.72);
    }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.0 });

    const matHeadLogo = makeCanvasDecal('mat_headstock_logo', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2D08A';
        ctx.font = `italic bold ${Math.round(h * 0.46)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.fillText('Aurelia', w * 0.5, h * 0.62, w * 0.86);
        ctx.strokeStyle = '#F2D08A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.76);
        ctx.lineTo(w * 0.82, h * 0.76);
        ctx.stroke();
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.45 });

    const matTunerScreen = makeCanvasDecal('mat_tuner_oled', (ctx, w, h) => {
        ctx.fillStyle = '#0D131A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#293847';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = glowHex;
        ctx.font = `bold ${Math.round(h * 0.48)}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('A 440', w * 0.5, h * 0.54, w * 0.82);
        for (let i = -3; i <= 3; i++) {
            ctx.fillStyle = i === 0 ? '#3DF59A' : '#3C5266';
            ctx.fillRect(w * 0.5 + i * w * 0.10 - 5, h * 0.68, 10, i === 0 ? h * 0.22 : h * 0.14);
        }
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2A1D15';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D6A44B';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#F4D898';
        ctx.font = `bold ${Math.round(h * 0.40)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.fillText('TEARDROP A-8', w * 0.5, h * 0.64, w * 0.84);
    }, { width: 256, height: 96, transparent: false, roughness: 0.34, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunburst_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mandolin_top) matByName.mat_mandolin_top.color.set(p.top);
        if (matByName.mat_mandolin_body) matByName.mat_mandolin_body.color.set(p.body);
        if (matByName.mat_mandolin_ebony) matByName.mat_mandolin_ebony.color.set(p.ebony);
        if (matByName.mat_mandolin_binding) matByName.mat_mandolin_binding.color.set(p.binding);
        if (matByName.mat_mandolin_guard) matByName.mat_mandolin_guard.color.set(p.guard);
        if (matByName.mat_mandolin_brass) matByName.mat_mandolin_brass.color.set(p.brass);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.stand);
        if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.20);
            setNightEmissive(matByName.mat_stage_glow, g, 1.45);
        }
        if (matByName.mat_tuner_oled) {
            setDayEmissive(matByName.mat_tuner_oled, g, 0.25);
            setNightEmissive(matByName.mat_tuner_oled, g, 1.35);
        }
    });

    // ---- 1. Folding Wooden & Brass A-Frame Stage Stand ----
    const standGroup = markNamedPart(makeGroup('mandolin_stage_stand'));
    animGroup.add(standGroup);

    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.016 * S], [L.rFoot * 0.72, 0.022 * S], [0, 0.022 * S]], 10);
    const legTopY = L.standH;
    const legTopZ = -0.026 * S;
    const frontFootZ = 0.078 * S;
    const rearFootZ = -0.155 * S;
    const halfBotX = L.standW * 0.5;
    const halfTopX = 0.042 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * halfBotX;
        const tx = sgn * halfTopX;

        const frontFoot = makeMesh(`stand_foot_front_${tag}`, footGeo, matRubber);
        frontFoot.position.set(fx, 0, frontFootZ);
        const rearFoot = makeMesh(`stand_foot_rear_${tag}`, footGeo, matRubber);
        rearFoot.position.set(fx * 0.88, 0, rearFootZ);
        standGroup.add(frontFoot, rearFoot);

        makeStrutBetween(`stand_front_leg_${tag}`, [fx, 0.016 * S, frontFootZ], [tx, legTopY, legTopZ], [0.012 * S, 0.010 * S], matStand, { parent: standGroup, embed: 0.010 * S });
        makeStrutBetween(`stand_rear_leg_${tag}`, [fx * 0.88, 0.016 * S, rearFootZ], [tx, legTopY - 0.012 * S, legTopZ - 0.012 * S], [0.011 * S, 0.009 * S], matStand, { parent: standGroup, embed: 0.010 * S });
        makeStrutBetween(`stand_side_brace_${tag}`, [fx * 0.94, 0.125 * S, 0.048 * S], [fx * 0.84, 0.125 * S, -0.118 * S], 0.006 * S, matBrass, { parent: standGroup, embed: 0.010 * S });

        // Curved rubber-padded lower cradle arms cupping the teardrop bout
        const armX = sgn * (0.066 * bodyFullness * S);
        const cradlePts = [
            [armX, L.cradleY + 0.012 * S, 0.036 * S],
            [armX, L.cradleY - 0.002 * S, 0.068 * S],
            [armX, L.cradleY + 0.004 * S, 0.104 * S],
            [armX, L.cradleY + 0.026 * S, 0.118 * S]
        ];
        const cradleArm = makeMesh(`stand_cradle_arm_${tag}`, makeTaperedTube(cradlePts, [0.011 * S, 0.012 * S, 0.012 * S, 0.009 * S], 10, 8), matRubber);
        standGroup.add(cradleArm);
    }
    footGeo.dispose();

    const hingeBar = markNamedPart(makeMesh('stand_top_yoke', bakeConvexEdgeHighlight(makeRoundedBox(halfTopX * 2.4, 0.028 * S, 0.034 * S, 0.008 * S, 2, 2.5)), matStand));
    hingeBar.position.set(0, legTopY, legTopZ - 0.004 * S);
    const yokePad = makeMesh('stand_yoke_pad', makeRoundedBox(halfTopX * 1.9, 0.024 * S, 0.022 * S, 0.007 * S, 2, 2.4), matRubber);
    yokePad.position.set(0, legTopY + 0.002 * S, legTopZ + 0.014 * S);

    const frontCrossbar = makeMesh('stand_front_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.88, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matStand);
    frontCrossbar.position.set(0, 0.115 * S, 0.052 * S);
    const rearCrossbar = makeMesh('stand_rear_crossbar', makeRoundedBox(L.standW * 0.78, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.5), matStand);
    rearCrossbar.position.set(0, 0.125 * S, -0.118 * S);

    const plaqueFrame = makeMesh('stand_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.5)), matBrass);
    plaqueFrame.position.set(0, 0.115 * S, 0.065 * S);
    standGroup.add(hingeBar, yokePad, frontCrossbar, rearCrossbar, plaqueFrame);
    mountSurfaceDecal('decal_stand_plaque', plaqueFrame, matPlaqueDecal, [0.074 * S, 0.022 * S], { face: '+z', surfaceOffset: 0.0035 * S });

    // Subtle localized night LED bar tucked along rear crossbar (<= 10% emissive rule)
    const ledStrip = makeMesh('stand_night_accent_led', makeRoundedBox(L.standW * 0.36, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlow, false);
    ledStrip.position.set(0, 0.115 * S, 0.039 * S);
    standGroup.add(ledStrip);

    // ---- 2. Teardrop A-Style Mandolin Assembly (Leaning Naturally in Cradle) ----
    const mandolinGroup = markNamedPart(makeGroup('mandolin_instrument_root'));
    mandolinGroup.position.set(0, L.bodyCenterY, L.bodyCenterZ);
    mandolinGroup.rotation.x = -L.tiltRad;
    animGroup.add(mandolinGroup);

    // Build smooth symmetrical teardrop contour (24 points, CCW)
    const makeTeardrop2D = (wScale, hScale) => {
        const pts = [];
        const N = 28;
        for (let i = 0; i < N; i++) {
            const th = (i / N) * Math.PI * 2;
            const s = Math.sin(th);
            const c = Math.cos(th);
            // Teardrop: full rounded lower bout (y < 0), graceful pear taper to neck apex (y > 0)
            const yNorm = -c;
            const taper = yNorm > 0 ? Math.pow(1 - yNorm * 0.74, 0.72) : (1.0 + 0.06 * Math.sin(Math.abs(yNorm) * Math.PI));
            const x = s * (L.bodyW * 0.5) * taper * wScale;
            const y = yNorm * (L.bodyH * 0.5) * hScale + 0.008 * S;
            pts.push([x, y]);
        }
        return pts;
    };

    const outerTeardrop = makeTeardrop2D(1.0, 1.0);
    const bindingTeardrop = makeTeardrop2D(1.018, 1.014);
    const innerPlateTeardrop = makeTeardrop2D(0.955, 0.962);

    // Main mahogany acoustic sides (rim)
    const bodyRim = markNamedPart(makeMesh('mandolin_body_rim', makeBeveledExtrude(outerTeardrop, L.bodyD, 0.005 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true
    }), matBody));
    mandolinGroup.add(bodyRim);

    // Cream binding rings stepping cleanly outside rim on front (+Z) and back (-Z)
    const frontBinding = makeMesh('mandolin_binding_front', makeBeveledExtrude(bindingTeardrop, 0.006 * S, 0.002 * S, {
        axis: 'z', bevelSegments: 1, smoothBevel: true
    }), matBinding);
    frontBinding.position.z = L.bodyD * 0.5 - 0.003 * S;
    const backBinding = makeMesh('mandolin_binding_back', makeBeveledExtrude(bindingTeardrop, 0.006 * S, 0.002 * S, {
        axis: 'z', bevelSegments: 1, smoothBevel: true
    }), matBinding);
    backBinding.position.z = -L.bodyD * 0.5 + 0.003 * S;
    mandolinGroup.add(frontBinding, backBinding);

    // Carved Archtop Soundboard (+Z) & Arched Back Plate (-Z)
    const frontTop = markNamedPart(makeMesh('mandolin_soundboard_top', makeBeveledExtrude(innerPlateTeardrop, 0.008 * S, 0.005 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true
    }), matTop));
    frontTop.position.z = L.bodyD * 0.5 + 0.002 * S;

    const frontArchDome = makeMesh('mandolin_archtop_belly', makeSmoothBlob(L.bodyW * 0.42, {
        wSeg: 18, hSeg: 14, amp: 0.0, scaleX: 0.98, scaleY: 1.15, scaleZ: 0.14
    }), matTop);
    frontArchDome.position.set(0, -0.015 * S, L.bodyD * 0.5 + 0.004 * S);

    const backPlate = markNamedPart(makeMesh('mandolin_back_plate', makeBeveledExtrude(innerPlateTeardrop, 0.008 * S, 0.005 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true
    }), matBody));
    backPlate.position.z = -L.bodyD * 0.5 - 0.002 * S;

    const backArchDome = makeMesh('mandolin_back_arch', makeSmoothBlob(L.bodyW * 0.42, {
        wSeg: 18, hSeg: 14, amp: 0.0, scaleX: 0.98, scaleY: 1.15, scaleZ: 0.16
    }), matBody);
    backArchDome.position.set(0, -0.015 * S, -L.bodyD * 0.5 - 0.004 * S);

    // Back center seam inlay strip for rich back_34 craftsmanship
    const backSeam = makeMesh('mandolin_back_seam_inlay', makeRoundedBox(0.006 * S, L.bodyH * 0.78, 0.004 * S, 0.0015 * S, 1, 2.5), matBinding);
    backSeam.position.set(0, -0.005 * S, -L.bodyD * 0.5 - 0.016 * S);
    mandolinGroup.add(frontTop, frontArchDome, backPlate, backArchDome, backSeam);

    const soundboardZ = L.bodyD * 0.5 + 0.016 * S;

    // Oval Soundhole Cavity + Inlaid Rosette Ring + Luthier Label Decal
    const holeY = 0.022 * S;
    const holeGeo = makeLatheProfile([[0, 0], [L.rSoundhole, 0], [L.rSoundhole, 0.005 * S], [0, 0.005 * S]], 20);
    const soundholeMesh = markNamedPart(makeMesh('mandolin_soundhole', holeGeo, matSoundholeDark, false));
    soundholeMesh.rotation.x = Math.PI * 0.5;
    soundholeMesh.scale.set(1.0, 1.0, 1.28);
    soundholeMesh.position.set(0, holeY, soundboardZ + 0.002 * S);
    holeGeo.dispose();

    const rosetteMesh = makeMesh('mandolin_rosette_ring', new THREE.TorusGeometry(L.rSoundhole * 1.07, 0.0042 * S, 8, 24), matBinding);
    rosetteMesh.scale.set(1.0, 1.28, 0.65);
    rosetteMesh.position.set(0, holeY, soundboardZ + 0.005 * S);
    const rosetteInner = makeMesh('mandolin_rosette_brass', new THREE.TorusGeometry(L.rSoundhole * 1.16, 0.0022 * S, 6, 24), matBrass);
    rosetteInner.scale.set(1.0, 1.28, 0.65);
    rosetteInner.position.set(0, holeY, soundboardZ + 0.0045 * S);
    mandolinGroup.add(soundholeMesh, rosetteMesh, rosetteInner);

    mountSurfaceDecal('decal_luthier_label', soundholeMesh, matLabelDecal, [L.rSoundhole * 1.38, L.rSoundhole * 1.38], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0025 * S
    });

    // Adjustable Rosewood Bridge + Twin Brass Thumbwheels + Compensated Saddle
    const bridgeY = -0.068 * S;
    const bridgeBase = markNamedPart(makeMesh('mandolin_bridge_base', bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.5)), matEbony));
    bridgeBase.position.set(0, bridgeY, soundboardZ + 0.006 * S);
    const bridgeSaddle = makeMesh('mandolin_bridge_saddle', makeRoundedBox(0.068 * S, 0.011 * S, 0.010 * S, 0.003 * S, 1, 2.6), matEbony);
    bridgeSaddle.position.set(0, bridgeY, soundboardZ + 0.019 * S);
    const saddleBone = makeMesh('mandolin_saddle_bone', makeRoundedBox(0.056 * S, 0.004 * S, 0.005 * S, 0.0015 * S, 1, 2.5), matBinding);
    saddleBone.position.set(0, bridgeY, soundboardZ + 0.025 * S);
    mandolinGroup.add(bridgeBase, bridgeSaddle, saddleBone);

    const wheelGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.004 * S], [0, 0.004 * S]], 10);
    for (const sgn of [-1, 1]) {
        const thumbwheel = makeMesh(`bridge_thumbwheel_${sgn > 0 ? 'l' : 'r'}`, wheelGeo, matBrass);
        thumbwheel.rotation.x = Math.PI * 0.5;
        thumbwheel.position.set(sgn * 0.028 * S, bridgeY, soundboardZ + 0.012 * S);
        mandolinGroup.add(thumbwheel);
    }
    wheelGeo.dispose();

    // Engraved Brass Tailpiece + Bottom Endpin Button
    const tailPts = [
        [-0.024 * S, -0.036 * S], [0.024 * S, -0.036 * S],
        [0.017 * S, 0.024 * S], [-0.017 * S, 0.024 * S]
    ];
    const tailpiece = markNamedPart(makeMesh('mandolin_brass_tailpiece', makeBeveledExtrude(tailPts, 0.009 * S, 0.003 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true
    }), matBrass));
    tailpiece.position.set(0, -L.bodyH * 0.5 + 0.038 * S, soundboardZ + 0.006 * S);

    const tailLip = makeMesh('mandolin_tailpiece_lip', makeRoundedBox(0.044 * S, 0.012 * S, L.bodyD * 0.62, 0.004 * S, 1, 2.5), matBrass);
    tailLip.position.set(0, -L.bodyH * 0.5 + 0.004 * S, L.bodyD * 0.24);

    const endpinGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.009 * S, 0.008 * S], [0.006 * S, 0.015 * S], [0, 0.015 * S]], 10);
    const endpin = makeMesh('mandolin_endpin_button', endpinGeo, matBrass);
    endpin.rotation.x = Math.PI;
    endpin.position.set(0, -L.bodyH * 0.5 + 0.002 * S, 0);
    endpinGeo.dispose();
    mandolinGroup.add(tailpiece, tailLip, endpin);

    // Optional Elevated Tortoise-Shell Pickguard + Side Bracket + Tucked Pick
    if (hasPickguard) {
        const guardPts = [
            [-0.005 * S, 0.088 * S],
            [0.022 * S, 0.064 * S],
            [0.046 * S, 0.008 * S],
            [0.056 * S, -0.058 * S],
            [0.028 * S, -0.092 * S],
            [-0.010 * S, -0.072 * S],
            [-0.018 * S, -0.015 * S]
        ];
        const guardX = -0.058 * bodyFullness * S;
        const guardY = -0.012 * S;
        const guardZ = soundboardZ + 0.017 * S;
        const guardMesh = markNamedPart(makeMesh('mandolin_pickguard', makeBeveledExtrude(guardPts, 0.005 * S, 0.002 * S, {
            axis: 'z', bevelSegments: 1, smoothBevel: true
        }), matGuard));
        guardMesh.position.set(guardX, guardY, guardZ);
        guardMesh.rotation.y = -0.04;

        const guardTrim = makeMesh('mandolin_pickguard_binding', makeBeveledExtrude(guardPts, 0.003 * S, 0.0015 * S, {
            axis: 'z', bevelSegments: 1, smoothBevel: true
        }), matBinding);
        guardTrim.scale.set(1.04, 1.03, 1.0);
        guardTrim.position.set(guardX, guardY, guardZ - 0.003 * S);
        guardTrim.rotation.y = -0.04;

        makeStrutBetween('pickguard_brass_bracket',
            [guardX - 0.024 * S, guardY - 0.018 * S, guardZ - 0.002 * S],
            [-L.bodyW * 0.47, guardY - 0.022 * S, L.bodyD * 0.16],
            0.0032 * S, matBrass, { parent: mandolinGroup, embed: 0.006 * S });

        const pickPts = [[0, 0.014 * S], [0.012 * S, -0.004 * S], [0.008 * S, -0.014 * S], [-0.008 * S, -0.014 * S], [-0.012 * S, -0.004 * S]];
        const pickMesh = makeMesh('mandolin_plectrum_pick', makeBeveledExtrude(pickPts, 0.0024 * S, 0.0008 * S, { axis: 'z' }), matBinding);
        pickMesh.position.set(guardX + 0.016 * S, guardY + 0.014 * S, guardZ + 0.0045 * S);
        pickMesh.rotation.z = -0.45;
        mandolinGroup.add(guardMesh, guardTrim, pickMesh);
    }

    // ---- 3. Sculpted Neck, Bound Ebony Fretboard & Frets ----
    const neckStartY = L.neckBaseY - 0.012 * S;
    const neckEndY = L.neckBaseY + L.neckLen;
    const neckPts = [
        [0, neckStartY, 0.002 * S],
        [0, neckStartY + L.neckLen * 0.45, 0.008 * S],
        [0, neckEndY, 0.012 * S]
    ];
    const neckMesh = markNamedPart(makeMesh('mandolin_neck', makeTaperedTube(neckPts, [0.023 * S, 0.018 * S, 0.0155 * S], 12, 10, {
        profile: 'd_trim', normalHint: [0, 0, -1]
    }), matBody));
    mandolinGroup.add(neckMesh);

    const neckHeel = makeMesh('mandolin_neck_heel', makeRoundedBox(0.044 * S, 0.048 * S, L.bodyD * 0.72, 0.012 * S, 2, 2.4), matBody);
    neckHeel.position.set(0, L.neckBaseY - 0.010 * S, -0.004 * S);
    const heelCap = makeMesh('mandolin_heel_cap', makeRoundedBox(0.032 * S, 0.022 * S, 0.008 * S, 0.004 * S, 1, 2.5), matBinding);
    heelCap.position.set(0, L.neckBaseY - 0.010 * S, -L.bodyD * 0.36 - 0.004 * S);
    mandolinGroup.add(neckHeel, heelCap);

    // Fretboard extends slightly over the upper soundboard toward soundhole
    const fbBotY = holeY + L.rSoundhole * 1.32;
    const fbTopY = neckEndY;
    const fbLen = fbTopY - fbBotY;
    const fbZ = soundboardZ + 0.008 * S;

    const fretboard = markNamedPart(makeMesh('mandolin_fretboard', makeRoundedBox(0.042 * S, fbLen, 0.009 * S, 0.0025 * S, {
        segments: 2, smoothness: 2.5, taper: 0.74, taperAnchor: 'bottom'
    }), matEbony));
    fretboard.position.set(0, fbBotY + fbLen * 0.5, fbZ);

    const fbBinding = makeMesh('mandolin_fretboard_binding', makeRoundedBox(0.046 * S, fbLen + 0.003 * S, 0.006 * S, 0.002 * S, {
        segments: 1, smoothness: 2.5, taper: 0.74, taperAnchor: 'bottom'
    }), matBinding);
    fbBinding.position.set(0, fbBotY + fbLen * 0.5, fbZ - 0.0025 * S);
    mandolinGroup.add(fretboard, fbBinding);

    // 12 Nickel-Brass Fret Wires + Pearloid Position Dots
    const dotFrets = new Set([3, 5, 7, 10]);
    const dotGeo = makeLatheProfile([[0, 0], [0.0032 * S, 0], [0.0032 * S, 0.002 * S], [0, 0.002 * S]], 8);
    for (let i = 1; i <= 12; i++) {
        const u = i / 13;
        const fy = fbTopY - fbLen * Math.pow(u, 0.88) * 0.92;
        const tFromBot = (fy - fbBotY) / fbLen;
        const fw = (0.041 * (1 - 0.26 * tFromBot)) * S;
        const fretBar = makeMesh(`mandolin_fret_${i}`, makeRoundedBox(fw, 0.0024 * S, 0.003 * S, 0.0008 * S, 1, 2.5), matBrass, false);
        fretBar.position.set(0, fy, fbZ + 0.0052 * S);
        mandolinGroup.add(fretBar);
        if (dotFrets.has(i)) {
            const dot = makeMesh(`mandolin_inlay_dot_${i}`, dotGeo, matBinding, false);
            dot.rotation.x = Math.PI * 0.5;
            dot.position.set(0, fy + 0.009 * S, fbZ + 0.0042 * S);
            mandolinGroup.add(dot);
        }
    }
    dotGeo.dispose();

    const boneNut = makeMesh('mandolin_bone_nut', makeRoundedBox(0.032 * S, 0.006 * S, 0.009 * S, 0.002 * S, 1, 2.5), matBinding);
    boneNut.position.set(0, fbTopY + 0.002 * S, fbZ + 0.004 * S);
    mandolinGroup.add(boneNut);

    // ---- 4. Angled Paddle Headstock & 8 Tuning Machines ----
    const headGroup = markNamedPart(makeGroup('mandolin_headstock_group'));
    headGroup.position.set(0, fbTopY + 0.003 * S, fbZ - 0.002 * S);
    headGroup.rotation.x = -L.headTiltRad;
    mandolinGroup.add(headGroup);

    const headPts = [
        [-0.017 * S, 0], [0.017 * S, 0],
        [0.031 * S, L.headLen * 0.30],
        [0.034 * S, L.headLen * 0.86],
        [0.022 * S, L.headLen * 0.98],
        [0, L.headLen * 1.03],
        [-0.022 * S, L.headLen * 0.98],
        [-0.034 * S, L.headLen * 0.86],
        [-0.031 * S, L.headLen * 0.30]
    ];
    const headSlab = markNamedPart(makeMesh('mandolin_headstock', makeBeveledExtrude(headPts, 0.014 * S, 0.003 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true
    }), matEbony));
    headSlab.position.z = -0.005 * S;
    const headBind = makeMesh('mandolin_headstock_binding', makeBeveledExtrude(headPts, 0.005 * S, 0.0015 * S, {
        axis: 'z', bevelSegments: 1, smoothBevel: true
    }), matBinding);
    headBind.scale.set(1.03, 1.02, 1.0);
    headBind.position.z = -0.001 * S;
    headGroup.add(headSlab, headBind);

    mountSurfaceDecal('decal_headstock_logo', headSlab, matHeadLogo, [0.044 * S, 0.022 * S], {
        face: '+z', offsetUV: [0, 0.042 * S], surfaceOffset: 0.0045 * S
    });

    // Brass tuner plates on rear (-Z) + 8 tuning posts (+Z) + 8 pearloid oval buttons
    const postGeo = new THREE.CylinderGeometry(0.0034 * S, 0.0038 * S, 0.016 * S, 8);
    const rButton = 0.0072 * S;
    const buttonGeo = makeRoundedBox(rButton * 1.1, rButton * 1.75, rButton * 0.72, rButton * 0.34, 2, 2.3);
    const postAnchors = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(`tuner_backplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.headLen * 0.74, 0.005 * S, 0.002 * S, 1, 2.5)), matBrass);
        plate.position.set(sgn * 0.020 * S, L.headLen * 0.54, -0.014 * S);
        headGroup.add(plate);

        for (let k = 0; k < 4; k++) {
            const py = L.headLen * (0.24 + k * 0.20);
            const px = sgn * 0.021 * S;
            const post = makeMesh(`tuner_post_${tag}_${k + 1}`, postGeo, matBrass, false);
            post.rotation.x = Math.PI * 0.5;
            post.position.set(px, py, 0.009 * S);

            const shaft = makeMesh(`tuner_shaft_${tag}_${k + 1}`, new THREE.CylinderGeometry(0.0022 * S, 0.0022 * S, 0.018 * S, 6), matBrass, false);
            shaft.rotation.z = Math.PI * 0.5;
            shaft.position.set(sgn * 0.036 * S, py, -0.009 * S);

            const btn = makeMesh(`tuner_button_${tag}_${k + 1}`, buttonGeo, matBinding, false);
            btn.position.set(sgn * 0.048 * S, py, -0.009 * S);
            headGroup.add(post, shaft, btn);
            postAnchors.push({ sgn, k, local: [px, py, 0.012 * S] });
        }
    }
    postGeo.dispose();
    buttonGeo.dispose();

    // ---- 5. 8 Paired Strings (4 Courses x 2 Strings) ----
    const courseOffsets = [-0.0115 * S, -0.0040 * S, 0.0040 * S, 0.0115 * S];
    const tailY = -L.bodyH * 0.5 + 0.056 * S;
    const bridgeStrZ = soundboardZ + 0.0285 * S;
    const nutStrZ = fbZ + 0.0095 * S;
    const cosH = Math.cos(L.headTiltRad);
    const sinH = Math.sin(L.headTiltRad);

    for (let c = 0; c < 4; c++) {
        for (let sub = 0; sub < 2; sub++) {
            const pairOff = (sub === 0 ? -0.0014 : 0.0014) * S;
            const xNut = courseOffsets[c] * 0.85 + pairOff;
            const xBridge = courseOffsets[c] * 1.48 + pairOff;
            const xTail = courseOffsets[c] * 1.05 + pairOff;
            const idx = c * 2 + sub + 1;

            // Tailpiece -> Bridge Saddle -> Nut
            makeStrutBetween(`mandolin_string_lower_${idx}`, [xTail, tailY, soundboardZ + 0.013 * S], [xBridge, bridgeY, bridgeStrZ], L.rString, matStrings, { parent: mandolinGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
            makeStrutBetween(`mandolin_string_main_${idx}`, [xBridge, bridgeY, bridgeStrZ], [xNut, fbTopY + 0.002 * S, nutStrZ], L.rString, matStrings, { parent: mandolinGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });

            // Nut -> Headstock Tuning Post (transformed into mandolinGroup space)
            const sgn = c < 2 ? -1 : 1;
            const kIdx = sgn < 0 ? (c * 2 + sub) : ((3 - c) * 2 + (1 - sub));
            const postLocalY = L.headLen * (0.24 + kIdx * 0.20);
            const postLocalZ = 0.011 * S;
            const pY = (fbTopY + 0.003 * S) + postLocalY * cosH + postLocalZ * sinH;
            const pZ = (fbZ - 0.002 * S) - postLocalY * sinH + postLocalZ * cosH;
            makeStrutBetween(`mandolin_string_head_${idx}`, [xNut, fbTopY + 0.002 * S, nutStrZ], [sgn * 0.021 * S, pY, pZ], L.rString, matStrings, { parent: mandolinGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
        }
    }

    // ---- 6. Optional Clip-On Headstock Digital OLED Tuner ----
    if (hasHeadstockTuner) {
        const tunerGroup = markNamedPart(makeGroup('headstock_clip_tuner'));
        tunerGroup.position.set(0.032 * S, L.headLen * 0.84, -0.003 * S);
        tunerGroup.rotation.set(0.08, -0.22, -0.25);
        headGroup.add(tunerGroup);

        const clipJaw = makeMesh('tuner_clip_clamp', makeRoundedBox(0.022 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.5), matRubber);
        const tunerArm = makeMesh('tuner_swivel_arm', makeRoundedBox(0.022 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5), matRubber);
        tunerArm.position.set(0.016 * S, 0.008 * S, 0.004 * S);
        const tunerPod = markNamedPart(makeMesh('tuner_oled_body', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.012 * S, 0.004 * S, 2, 2.5)), matRubber));
        tunerPod.position.set(0.036 * S, 0.018 * S, 0.008 * S);
        tunerGroup.add(clipJaw, tunerArm, tunerPod);

        mountSurfaceDecal('decal_tuner_oled', tunerPod, matTunerScreen, [0.036 * S, 0.019 * S], {
            face: '+z', surfaceOffset: 0.003 * S
        });
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('grip', mandolinGroup, [0, L.neckBaseY + L.neckLen * 0.48, 0.006 * S], [0, 0, 0], {
        provides: 'tool', accepts: ['prop_small']
    });
    addSocket('tabletop_center', standGroup, [0, 0.13 * S, 0.05 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(standGroup, { name: 'col_mandolin_stand', type: 'box', parentNode: standGroup, layer: 'prop' });
    addAutoCollider(mandolinGroup, { name: 'col_mandolin_instrument', type: 'box', parentNode: mandolinGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}