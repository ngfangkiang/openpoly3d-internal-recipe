// Asset: mic_fur_deadcat | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Broadcast shotgun microphone with sculpted multi-layer deadcat fur windscreen, shock mount, XLR tail & showcase plinth.
// Rig: handheld_showcase (mic_tilt_pivot + core_pivot tally ring) | Zeroed Rest Pose | WebGL2 & WebGPU-safe.

export const meta = {
    id: 'mic_fur_deadcat',
    name: 'Broadcast Deadcat Fur Microphone',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'audio_broadcast', 'tilt_mount'],
    sceneTags: ['microphone', 'mic', 'fur', 'deadcat', 'windscreen', 'studio', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_silver_fox', options: ['studio_silver_fox', 'charcoal_cinema', 'arctic_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        furFluff: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasShockMount: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Studio Silver Fox',
            values: { colorway: 'studio_silver_fox', accentColor: '', furFluff: 1.0, hasPedestal: true, hasShockMount: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Mic',
            values: { colorway: 'charcoal_cinema', accentColor: '', furFluff: 0.75, hasPedestal: false, hasShockMount: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Plush Cinema Boom',
            values: { colorway: 'arctic_cream', accentColor: '', furFluff: 1.35, hasPedestal: true, hasShockMount: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Studio Tally',
            values: { colorway: 'charcoal_cinema', accentColor: '#FF3B6B', furFluff: 1.15, hasPedestal: true, hasShockMount: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Direct Yoke Broadcast',
            values: { colorway: 'studio_silver_fox', accentColor: '#FF9E2C', furFluff: 0.9, hasPedestal: true, hasShockMount: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['studio_boom_arm_desk', 'portable_audio_recorder', 'closed_back_studio_headphones', 'xlr_podcast_mixer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_silver_fox', 'charcoal_cinema', 'arctic_cream'], 'studio_silver_fox');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const furFluff = clamp(options.furFluff, 0.75, 1.35, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasShockMount = options.hasShockMount !== undefined ? Boolean(options.hasShockMount) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, furFluff, hasPedestal, hasShockMount, nightMode, scale: S });

    const PALETTES = {
        studio_silver_fox: {
            furBase: '#A6AEB8', furTip: '#4D5560', barrel: '#272C34', metal: '#B8C4D0',
            brass: '#D4A24C', plinth: '#232830', band: '#C93B4B', glow: '#00E5FF'
        },
        charcoal_cinema: {
            furBase: '#505762', furTip: '#2A2F38', barrel: '#323842', metal: '#8F9AA6',
            brass: '#D4A24C', plinth: '#1E222A', band: '#D9822B', glow: '#FF9E2C'
        },
        arctic_cream: {
            furBase: '#EAE4D8', furTip: '#B5AA98', barrel: '#3A3E46', metal: '#D6CEC0',
            brass: '#C99642', plinth: '#2A2724', band: '#2F6FD6', glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_silver_fox;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        furFluff,
        hasPedestal,
        hasShockMount,
        plinthW: 0.78 * S,
        plinthH: 0.14 * S,
        plinthD: 0.64 * S,
        baseY: hasPedestal ? 0.168 * S : 0.0,
        rStandBase: 0.22 * S,
        standBaseH: 0.056 * S,
        rCol: 0.034 * S,
        colH: 0.34 * S,
        yokeH: 0.11 * S,
        pivotY: (hasPedestal ? 0.168 * S : 0.0) + 0.056 * S + 0.34 * S + 0.075 * S,
        rBarrel: 0.056 * S,
        barrelLen: 0.36 * S,
        barrelRearZ: -0.34 * S,
        ringZ: 0.015 * S,
        rFurCore: 0.118 * S * furFluff,
        furLen: 0.46 * S,
        furCenterZ: 0.23 * S,
        rHoop: 0.118 * S,
        hoopFrontZ: -0.055 * S,
        hoopRearZ: -0.245 * S
    });

    const matFurBase = makeMat('mat_mic_fur_base', 'cloth_accent', {
        color: pal.furBase, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matFurTip = makeMat('mat_mic_fur_tip', 'secondary_trim', {
        color: pal.furTip, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBarrel = makeMat('mat_mic_barrel', 'primary_surface', {
        color: pal.barrel, roughness: 0.44, metalness: 0.14, microKind: 'knurled_grip', hdrClearcoat: 0.25
    });
    const matMetal = makeMat('mat_mic_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_mic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_mic_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.85, metalness: 0.04, microKind: 'rubber'
    });
    const matBand = makeMat('mat_mic_band', 'cloth_accent', {
        color: pal.band, roughness: 0.68, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_mic_tally_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_silver_fox;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mic_fur_base) matByName.mat_mic_fur_base.color.set(p.furBase);
        if (matByName.mat_mic_fur_tip) matByName.mat_mic_fur_tip.color.set(p.furTip);
        if (matByName.mat_mic_barrel) matByName.mat_mic_barrel.color.set(p.barrel);
        if (matByName.mat_mic_metal) matByName.mat_mic_metal.color.set(p.metal);
        if (matByName.mat_mic_brass) matByName.mat_mic_brass.color.set(p.brass);
        if (matByName.mat_mic_plinth) matByName.mat_mic_plinth.color.set(p.plinth);
        if (matByName.mat_mic_band) matByName.mat_mic_band.color.set(p.band);
        if (matByName.mat_mic_tally_glow) {
            matByName.mat_mic_tally_glow.color.set(g);
            setDayEmissive(matByName.mat_mic_tally_glow, g, 0.32);
            setNightEmissive(matByName.mat_mic_tally_glow, g, 1.55);
        }
    });

    const standParts = [];

    if (L.hasPedestal) {
        const footGeo = makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.39), 0.016 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
                standParts.push(foot);
            }
        }
        footGeo.dispose();

        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, 0.022 * S + L.plinthH * 0.5, 0);
        animGroup.add(plinth);
        standParts.push(plinth);

        const plinthDeck = makeMesh(
            'showcase_plinth_deck',
            makeRoundedBox(L.plinthW * 0.86, 0.022 * S, L.plinthD * 0.84, 0.012 * S, 2, 2.55),
            matMetal
        );
        plinthDeck.position.set(0, 0.022 * S + L.plinthH + 0.005 * S, 0);
        animGroup.add(plinthDeck);
        standParts.push(plinthDeck);

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.35 * S, 0.098 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        standParts.push(plaqueHousing);

        const matPlaque = makeCanvasDecal('mat_mic_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F141D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('DEADCAT PRO-90', 30, 62, w - 60);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 20px monospace';
            ctx2d.fillText('48V PHANTOM  -32dB WIND', 30, 96, w - 60);
            for (let i = 0; i < 14; i++) {
                ctx2d.fillStyle = i < 10 ? '#3FB950' : (i < 12 ? '#FF9E2C' : '#FF3B6B');
                ctx2d.fillRect(30 + i * 31, 114, 23, 24);
            }
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.30 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // Weighted circular studio base & telescoping riser column
    const baseGeo = makeLatheProfile([
        [0, 0],
        [L.rStandBase, 0],
        [L.rStandBase, 0.016 * S],
        [L.rStandBase * 0.90, 0.042 * S],
        [L.rCol * 2.1, L.standBaseH],
        [0, L.standBaseH]
    ], 24);
    const standBase = markNamedPart(makeMesh('mic_stand_base', baseGeo, matBarrel));
    standBase.position.set(0, L.baseY, 0);
    animGroup.add(standBase);
    standParts.push(standBase);

    const colGeo = makeLatheProfile([
        [0, 0],
        [L.rCol * 1.48, 0],
        [L.rCol * 1.48, 0.045 * S],
        [L.rCol * 1.10, 0.062 * S],
        [L.rCol, 0.18 * S],
        [L.rCol * 1.28, 0.195 * S],
        [L.rCol * 1.28, 0.245 * S],
        [L.rCol * 0.82, 0.260 * S],
        [L.rCol * 0.82, L.colH],
        [0, L.colH]
    ], 20);
    const standCol = markNamedPart(makeMesh('mic_stand_column', colGeo, matMetal));
    standCol.position.set(0, L.baseY + L.standBaseH - 0.010 * S, 0);
    animGroup.add(standCol);
    standParts.push(standCol);

    const yokeBase = makeMesh(
        'mic_yoke_bridge',
        makeRoundedBox(0.14 * S, 0.034 * S, 0.076 * S, 0.010 * S, 2, roleProfile.smoothness),
        matBarrel
    );
    yokeBase.position.set(0, L.pivotY - 0.078 * S, 0);
    animGroup.add(yokeBase);
    standParts.push(yokeBase);

    const earGeo = makeRoundedBox(0.024 * S, 0.098 * S, 0.064 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`mic_yoke_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matMetal);
        ear.position.set(sx * 0.056 * S, L.pivotY - 0.024 * S, 0);
        animGroup.add(ear);
        standParts.push(ear);
    }
    earGeo.dispose();

    // Asymmetric side tension thumbscrew on +X yoke ear
    const knobGeo = makeLatheProfile([
        [0, 0],
        [0.016 * S, 0],
        [0.016 * S, 0.028 * S],
        [0.036 * S, 0.032 * S],
        [0.036 * S, 0.058 * S],
        [0.028 * S, 0.068 * S],
        [0, 0.068 * S]
    ], 16);
    const thumbKnob = markNamedPart(makeMesh('mic_tension_thumbscrew', knobGeo, matBrass));
    thumbKnob.rotation.z = -Math.PI * 0.5;
    thumbKnob.position.set(0.056 * S, L.pivotY, 0);
    animGroup.add(thumbKnob);
    standParts.push(thumbKnob);

    // Zeroed Rest Pose tilt pivot + preview broadcast elevation offset
    const micTiltPivot = markNamedPart(mountPivotAtLocal('mic_tilt_pivot', animGroup, [0, L.pivotY, 0], {
        role: 'mount_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 45] }
    }));
    const micTiltOffset = makeOffsetGroup(micTiltPivot, 'mic_tilt_offset', { rot: [-0.22, 0, 0] });

    const micParts = [];

    // Knuckle hub inside yoke ears
    const knuckle = makeMesh(
        'mic_tilt_knuckle',
        makeRoundedBox(0.088 * S, 0.056 * S, 0.086 * S, 0.016 * S, 2, roleProfile.smoothness),
        matBarrel
    );
    micTiltOffset.add(knuckle);
    micParts.push(knuckle);

    // Lower spine rail connecting knuckle to shock mount or direct saddle
    const spineRail = makeMesh(
        'mic_mount_spine',
        makeRoundedBox(0.048 * S, 0.030 * S, 0.28 * S, 0.008 * S, 2, roleProfile.smoothness),
        matMetal
    );
    spineRail.position.set(0, 0.032 * S, -0.135 * S);
    micTiltOffset.add(spineRail);
    micParts.push(spineRail);

    const micAxisY = 0.165 * S;

    if (L.hasShockMount) {
        const hoopGeo = new THREE.TorusGeometry(L.rHoop, 0.013 * S, 10, 28);
        const hoopPositions = [
            { tag: 'front', z: L.hoopFrontZ },
            { tag: 'rear', z: L.hoopRearZ }
        ];
        for (const hp of hoopPositions) {
            const hoop = markNamedPart(makeMesh(`shock_hoop_${hp.tag}`, hoopGeo, matMetal));
            hoop.position.set(0, micAxisY, hp.z);
            micTiltOffset.add(hoop);
            micParts.push(hoop);

            const strut = makeStrutBetween(
                `shock_riser_${hp.tag}`,
                [0, 0.036 * S, hp.z],
                [0, micAxisY - L.rHoop + 0.004 * S, hp.z],
                0.014 * S,
                matBarrel,
                { embed: 0.012 * S, parent: micTiltOffset }
            );
            micParts.push(strut);

            for (let i = 0; i < 4; i++) {
                const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
                const pxOuter = Math.cos(ang) * (L.rHoop - 0.004 * S);
                const pyOuter = micAxisY + Math.sin(ang) * (L.rHoop - 0.004 * S);
                const pxInner = Math.cos(ang) * (L.rBarrel - 0.004 * S);
                const pyInner = micAxisY + Math.sin(ang) * (L.rBarrel - 0.004 * S);
                const band = makeStrutBetween(
                    `shock_band_${hp.tag}_${i}`,
                    [pxOuter, pyOuter, hp.z],
                    [pxInner, pyInner, hp.z],
                    0.0065 * S,
                    matBand,
                    { embed: 0.008 * S, radialSeg: 8, parent: micTiltOffset }
                );
                micParts.push(band);
            }
        }
        hoopGeo.dispose();

        // Twin longitudinal shock-cage tie bars
        for (const sx of [-1, 1]) {
            const tieBar = makeStrutBetween(
                `shock_tie_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.rHoop, micAxisY, L.hoopRearZ],
                [sx * L.rHoop, micAxisY, L.hoopFrontZ],
                0.009 * S,
                matMetal,
                { embed: 0.010 * S, radialSeg: 10, parent: micTiltOffset }
            );
            micParts.push(tieBar);
        }
    } else {
        const directStem = makeStrutBetween(
            'direct_clamp_stem',
            [0, 0.036 * S, -0.15 * S],
            [0, micAxisY - L.rBarrel, -0.15 * S],
            0.022 * S,
            matMetal,
            { embed: 0.014 * S, radialSeg: 12, parent: micTiltOffset }
        );
        const directCollar = makeMesh(
            'direct_clamp_collar',
            makeRoundedBox(L.rBarrel * 2.38, L.rBarrel * 1.55, 0.14 * S, 0.018 * S, 2, roleProfile.smoothness),
            matBarrel
        );
        directCollar.position.set(0, micAxisY - 0.012 * S, -0.15 * S);
        micTiltOffset.add(directCollar);
        micParts.push(directStem, directCollar);
    }

    // Shotgun microphone metallic rear barrel (oriented along +Z)
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.78, 0],
        [L.rBarrel * 0.96, 0.024 * S],
        [L.rBarrel, 0.048 * S],
        [L.rBarrel, L.barrelLen - 0.030 * S],
        [L.rBarrel * 1.08, L.barrelLen - 0.018 * S],
        [L.rBarrel * 1.08, L.barrelLen],
        [0, L.barrelLen]
    ], 24);
    const micBarrel = markNamedPart(makeMesh('mic_shotgun_barrel', barrelGeo, matBarrel));
    micBarrel.rotation.x = Math.PI * 0.5;
    micBarrel.position.set(0, micAxisY, L.barrelRearZ);
    micTiltOffset.add(micBarrel);
    micParts.push(micBarrel);

    // Side acoustic interference-tube recessed vents (+X / -X)
    for (const sx of [-1, 1]) {
        const sideVent = makeMesh(
            `mic_acoustic_vent_${sx > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.022 * S, 0.044 * S, 0.15 * S, 0.008 * S, 0.012 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matMetal
        );
        sideVent.position.set(sx * (L.rBarrel - 0.004 * S), micAxisY, -0.145 * S);
        micTiltOffset.add(sideVent);
        micParts.push(sideVent);
    }

    // Top-rear low-cut / -10dB pad switch housing (top-down & back-3/4 detail)
    const switchPod = makeMesh(
        'mic_pad_switch_pod',
        makeRoundedBox(0.042 * S, 0.022 * S, 0.088 * S, 0.006 * S, 2, 2.5),
        matMetal
    );
    switchPod.position.set(0, micAxisY + L.rBarrel - 0.002 * S, -0.215 * S);
    const switchToggle = makeMesh(
        'mic_pad_switch_toggle',
        makeRoundedBox(0.014 * S, 0.018 * S, 0.020 * S, 0.004 * S, 2, 2.4),
        matBand
    );
    switchToggle.position.set(0, micAxisY + L.rBarrel + 0.012 * S, -0.205 * S);
    micTiltOffset.add(switchPod, switchToggle);
    micParts.push(switchPod, switchToggle);

    // Rear XLR 3-pin jack bezel + recessed brass pins + 48V LED status dot (back-3/4 hero detail)
    const xlrBezel = markNamedPart(makeMesh(
        'mic_xlr_bezel',
        new THREE.TorusGeometry(L.rBarrel * 0.72, 0.011 * S, 10, 22),
        matMetal
    ));
    xlrBezel.position.set(0, micAxisY, L.barrelRearZ - 0.004 * S);
    micTiltOffset.add(xlrBezel);
    micParts.push(xlrBezel);

    const xlrPinGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.024 * S, 8);
    const pinOffsets = [[-0.016 * S, 0.008 * S], [0.016 * S, 0.008 * S], [0, -0.016 * S]];
    for (let i = 0; i < pinOffsets.length; i++) {
        const pin = makeMesh(`mic_xlr_pin_${i + 1}`, xlrPinGeo, matBrass);
        pin.rotation.x = Math.PI * 0.5;
        pin.position.set(pinOffsets[i][0], micAxisY + pinOffsets[i][1], L.barrelRearZ - 0.002 * S);
        micTiltOffset.add(pin);
        micParts.push(pin);
    }
    xlrPinGeo.dispose();

    const rearLed = makeMesh('mic_48v_status_led', new THREE.SphereGeometry(0.011 * S, 10, 8), matGlow, false);
    rearLed.position.set(0, micAxisY + L.rBarrel * 0.82, L.barrelRearZ + 0.032 * S);
    micTiltOffset.add(rearLed);
    micParts.push(rearLed);

    // Glowing ON-AIR Tally Ring under core_pivot (Zeroed Rest Pose + idleMotion)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', micTiltOffset, [0, micAxisY, L.ringZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const tallyRing = makeMesh(
        'mic_tally_led_ring',
        new THREE.TorusGeometry(L.rBarrel * 1.12, 0.011 * S, 10, 28),
        matGlow,
        false
    );
    corePivot.add(tallyRing);
    micParts.push(tallyRing);

    // Neoprene deadcat rear elastic cuff + underside drawstring toggle
    const cuffGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.18, 0],
        [L.rBarrel * 1.26, 0.020 * S],
        [L.rBarrel * 1.38, 0.052 * S],
        [L.rFurCore * 0.84, 0.072 * S],
        [0, 0.072 * S]
    ], 22);
    const furCuff = markNamedPart(makeMesh('mic_fur_cuff', cuffGeo, matPlinth));
    furCuff.rotation.x = Math.PI * 0.5;
    furCuff.position.set(0, micAxisY, L.ringZ + 0.008 * S);
    micTiltOffset.add(furCuff);
    micParts.push(furCuff);

    const cordGeo = makeTaperedTube([
        [-0.016 * S, micAxisY - L.rBarrel * 1.16, L.ringZ + 0.032 * S],
        [-0.010 * S, micAxisY - L.rBarrel * 1.55, L.ringZ + 0.020 * S],
        [0.010 * S, micAxisY - L.rBarrel * 1.55, L.ringZ + 0.020 * S],
        [0.016 * S, micAxisY - L.rBarrel * 1.16, L.ringZ + 0.032 * S]
    ], 0.0055 * S, 10, 6);
    const drawCord = makeMesh('mic_fur_drawstring', cordGeo, matBand);
    const cordToggle = makeMesh('mic_fur_cord_lock', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4)), matBrass);
    cordToggle.position.set(0, micAxisY - L.rBarrel * 1.48, L.ringZ + 0.022 * S);
    micTiltOffset.add(drawCord, cordToggle);
    micParts.push(drawCord, cordToggle);

    // Hero Deadcat Fur Windscreen: plush organic inner core + layered sculpted fur tuft shingles
    const furCoreGeo = makeSmoothBlob(L.rFurCore, {
        wSeg: 22, hSeg: 16, amp: 0.075, freq: 3.6,
        scaleX: 1.0, scaleY: 1.0, scaleZ: (L.furLen * 0.52) / L.rFurCore, seed: 41
    });
    const furCore = markNamedPart(makeMesh('mic_fur_core', furCoreGeo, matFurBase));
    furCore.position.set(0, micAxisY, L.furCenterZ);
    micTiltOffset.add(furCore);
    micParts.push(furCore);

    // Sculpted teardrop fur lock geometry (+Y from base to soft tip)
    const rTuft = 0.044 * S * Math.sqrt(L.furFluff);
    const tuftLen = 0.135 * S * L.furFluff;
    const tuftGeo = makeLatheProfile([
        [0, 0],
        [rTuft * 0.72, tuftLen * 0.12],
        [rTuft, tuftLen * 0.36],
        [rTuft * 0.78, tuftLen * 0.68],
        [rTuft * 0.30, tuftLen * 0.90],
        [0, tuftLen]
    ], 8);

    const ringDefs = [
        { z: 0.095 * S, count: 7, rRing: L.rFurCore * 0.62, tiltBack: 1.18, scaleMul: 0.92 },
        { z: 0.185 * S, count: 8, rRing: L.rFurCore * 0.68, tiltBack: 1.12, scaleMul: 1.05 },
        { z: 0.280 * S, count: 8, rRing: L.rFurCore * 0.66, tiltBack: 1.06, scaleMul: 1.02 },
        { z: 0.370 * S, count: 7, rRing: L.rFurCore * 0.54, tiltBack: 0.92, scaleMul: 0.90 }
    ];

    let tuftIdx = 0;
    for (let rIdx = 0; rIdx < ringDefs.length; rIdx++) {
        const rd = ringDefs[rIdx];
        const phase = rIdx * 0.42;
        for (let i = 0; i < rd.count; i++) {
            const ang = phase + (i / rd.count) * Math.PI * 2 + (rand() - 0.5) * 0.18;
            const matTuft = (tuftIdx % 3 === 0) ? matFurTip : matFurBase;
            const tuft = makeMesh(`mic_fur_tuft_${rIdx}_${i}`, tuftGeo, matTuft);
            const rEmbed = rd.rRing * (0.94 + rand() * 0.10);
            tuft.position.set(
                Math.cos(ang) * rEmbed,
                micAxisY + Math.sin(ang) * rEmbed,
                rd.z + (rand() - 0.5) * 0.018 * S
            );
            // Orient tuft outward radially, swept gently backward (-Z) for authentic wind-combed deadcat fur
            tuft.rotation.order = 'ZYX';
            tuft.rotation.z = ang - Math.PI * 0.5;
            tuft.rotation.x = -(rd.tiltBack + (rand() - 0.5) * 0.22);
            const sLocal = rd.scaleMul * (0.90 + rand() * 0.22);
            tuft.scale.set(sLocal, sLocal, sLocal);
            micTiltOffset.add(tuft);
            micParts.push(tuft);
            tuftIdx++;
        }
    }

    // Front nose crown tuft cluster closing the tip with organic fluff
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.35;
        const noseTuft = makeMesh(`mic_fur_nose_tuft_${i}`, tuftGeo, i % 2 === 0 ? matFurTip : matFurBase);
        noseTuft.position.set(
            Math.cos(ang) * (L.rFurCore * 0.26),
            micAxisY + Math.sin(ang) * (L.rFurCore * 0.26),
            L.furCenterZ + L.furLen * 0.41
        );
        noseTuft.rotation.order = 'ZYX';
        noseTuft.rotation.z = ang - Math.PI * 0.5;
        noseTuft.rotation.x = 0.65 + (rand() - 0.5) * 0.18;
        noseTuft.scale.set(0.86, 0.88, 0.86);
        micTiltOffset.add(noseTuft);
        micParts.push(noseTuft);
    }
    tuftGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.pivotY + micAxisY + L.rFurCore * 1.45 + 0.16 * S, 0.08 * S], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider(standParts, { name: 'col_mic_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(micParts, { name: 'col_mic_fur_assembly', type: 'capsule', parentNode: micTiltOffset, axis: 'z', layer: 'equipment' });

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