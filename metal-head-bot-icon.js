// Asset: metal_head_bot_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Sculpted brushed-metal bot head showcase icon with recessed LED visor, ear cups, headband, and optional pedestal.
export const meta = {
    id: 'metal_head_bot_icon',
    name: 'Metal Head Bot Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'robot', 'bot', 'ai', 'metal', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_cyan', options: ['titanium_cyan', 'copper_amber', 'obsidian_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headDepth: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.02 },
        antennaStyle: { type: 'select', group: 'structure', default: 'dual_pods', options: ['single_fin', 'dual_pods', 'halo_array'] },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Titanium AI Bot',
            values: { colorway: 'titanium_cyan', accentColor: '', headDepth: 0.44, antennaStyle: 'dual_pods', hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Fin Icon',
            values: { colorway: 'titanium_cyan', accentColor: '', headDepth: 0.34, antennaStyle: 'single_fin', hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Copper Halo Bot',
            values: { colorway: 'copper_amber', accentColor: '', headDepth: 0.56, antennaStyle: 'halo_array', hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Obsidian Telemetry',
            values: { colorway: 'obsidian_magenta', accentColor: '#FF3B6B', headDepth: 0.46, antennaStyle: 'halo_array', hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Copper Crest Desk Bot',
            values: { colorway: 'copper_amber', accentColor: '#FF9E2C', headDepth: 0.40, antennaStyle: 'single_fin', hasPedestal: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['chat_bubble_ai_icon', 'cloud_server_cube_icon', 'neural_chip_badge_icon', 'shield_lock_cyber_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_cyan', 'copper_amber', 'obsidian_magenta'], 'titanium_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headDepth = clamp(options.headDepth, 0.34, 0.56, 0.44);
    const antennaStyle = pick(options.antennaStyle, ['single_fin', 'dual_pods', 'halo_array'], 'dual_pods');
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, headDepth, antennaStyle, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        titanium_cyan: { body: '#C4D0DC', hardware: '#8A99A8', trim: '#252B34', visor: '#101620', glow: '#00E5FF', tag: 'BOT-01' },
        copper_amber: { body: '#C98A5B', hardware: '#D4A24C', trim: '#2B2420', visor: '#161311', glow: '#FF9E2C', tag: 'MK-IV' },
        obsidian_magenta: { body: '#3B424E', hardware: '#B8C4D0', trim: '#1E222A', visor: '#0C0F16', glow: '#FF3B6B', tag: 'AI-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH: 0.14 * S,
        plinthD: 0.54 * S,
        stemH: 0.17 * S,
        headW: 0.68 * S,
        headH: 0.54 * S,
        headD: headDepth * S,
        visorW: 0.52 * S,
        visorH: 0.28 * S,
        rEar: 0.125 * S,
        earThick: 0.095 * S,
        rEye: 0.056 * S,
        rRing: 0.44 * S,
        headY: hasPedestal ? (0.14 + 0.16 + 0.27) * S : 0
    });

    const matBody = makeMat('mat_bot_body', 'primary_surface', {
        color: pal.body, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', normalScale: 0.35
    });
    const matHardware = makeMat('mat_bot_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTrim = makeMat('mat_bot_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'rubber', normalScale: 0.45
    });
    const matVisor = makeMat('mat_bot_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.08, metalness: 0.22, hdrClearcoat: 0.95, hdrClearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_bot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bot_body) matByName.mat_bot_body.color.set(p.body);
        if (matByName.mat_bot_hardware) matByName.mat_bot_hardware.color.set(p.hardware);
        if (matByName.mat_bot_trim) matByName.mat_bot_trim.color.set(p.trim);
        if (matByName.mat_bot_visor) matByName.mat_bot_visor.color.set(p.visor);
        if (matByName.mat_bot_glow) {
            matByName.mat_bot_glow.color.set(g);
            setDayEmissive(matByName.mat_bot_glow, g, 0.38);
            setNightEmissive(matByName.mat_bot_glow, g, 1.55);
        }
    });

    const headGroup = makeGroup('bot_head_group');
    headGroup.position.set(0, L.headY, 0);
    animGroup.add(headGroup);

    // Optional Pedestal, Spec Plaque & Sculpted Neck Assembly
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('bot_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matTrim));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`bot_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHardware);
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('bot_plaque_bezel', makeRoundedBox(0.32 * S, 0.088 * S, 0.040 * S, 0.012 * S, 2, 2.6), matHardware));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_bot_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(54, h * 0.5, 18, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 54px monospace';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(`${pal.tag} // AI`, 92, h * 0.52, w - 120);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('bot_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.062 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const neckGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.11 * S, 0.025 * S], [0.082 * S, 0.04 * S],
            [0.072 * S, L.stemH * 0.5], [0.086 * S, L.stemH - 0.03 * S], [0.105 * S, L.stemH], [0, L.stemH]
        ], 16);
        const neckStem = markNamedPart(makeMesh('bot_neck_stem', neckGeo, matHardware));
        neckStem.position.set(0, L.plinthH - 0.012 * S, 0);
        animGroup.add(neckStem);

        const collarGeo = makeRoundedBox(0.24 * S, 0.034 * S, 0.22 * S, 0.014 * S, 2, 2.5);
        const collarBot = makeMesh('bot_neck_collar_bot', collarGeo, matBody);
        collarBot.position.set(0, L.plinthH + 0.012 * S, 0);
        animGroup.add(collarBot);
        collarGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `bot_neck_strut_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.14 * S, L.plinthH - 0.005 * S, -0.02 * S],
                [sx * 0.11 * S, L.headY - L.headH * 0.44, -0.01 * S],
                [0.018 * S, 0.015 * S],
                matHardware,
                { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
            );
        }

        addAutoCollider([plinth, plaqueHousing], { name: 'col_bot_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    // Primary Metal Cranium Shell, Brow Hood & Chin Guard
    const headShell = markNamedPart(makeMesh('bot_head_shell', makeRoundedBox(L.headW, L.headH, L.headD, 0.11 * S, 3, 2.6), matBody));
    const browHood = markNamedPart(makeMesh('bot_brow_hood', makeRoundedBox(L.headW * 0.86, 0.075 * S, L.headD * 0.54, 0.026 * S, 2, 2.5, 0.94), matHardware));
    browHood.position.set(0, L.headH * 0.34, L.headD * 0.26);
    const chinGuard = markNamedPart(makeMesh('bot_chin_guard', makeRoundedBox(L.headW * 0.72, 0.088 * S, L.headD * 0.44, 0.028 * S, 2, 2.5, 1.06), matHardware));
    chinGuard.position.set(0, -L.headH * 0.39, L.headD * 0.26);
    headGroup.add(headShell, browHood, chinGuard);

    // Recessed Visor Bezel, Glossy Screen & 3D Glowing Eyes + Mouth Equalizer
    const visorZ = L.headD * 0.5 - 0.016 * S;
    const visorFrame = markNamedPart(makeMesh('bot_visor_frame', makeRecessedPanel(L.visorW, L.visorH, 0.062 * S, 0.036 * S, 0.034 * S, 0.009 * S), matTrim));
    visorFrame.position.set(0, 0.012 * S, visorZ);

    const visorGlass = markNamedPart(makeMesh('bot_visor_glass', makeRoundedBox(L.visorW - 0.076 * S, L.visorH - 0.076 * S, 0.022 * S, 0.010 * S, 2, 2.5), matVisor));
    visorGlass.position.set(0, 0.012 * S, visorZ + 0.008 * S);
    headGroup.add(visorFrame, visorGlass);

    const eyeZ = visorZ + 0.022 * S;
    const eyeRingGeo = new THREE.TorusGeometry(L.rEye, 0.011 * S, 8, 20);
    const eyeCoreGeo = makeRoundedBox(L.rEye * 1.15, L.rEye * 1.42, 0.020 * S, 0.022 * S, 2, 2.6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const eyeX = sx * 0.115 * S;
        const eyeY = 0.034 * S;
        const eyeCore = markNamedPart(makeMesh(`bot_eye_${tag}`, eyeCoreGeo, matGlow, false));
        eyeCore.position.set(eyeX, eyeY, eyeZ);
        const eyeRing = makeMesh(`bot_eye_ring_${tag}`, eyeRingGeo, matHardware);
        eyeRing.position.set(eyeX, eyeY, eyeZ - 0.005 * S);
        headGroup.add(eyeCore, eyeRing);
    }
    eyeRingGeo.dispose();
    eyeCoreGeo.dispose();

    const mouthHeights = [0.022 * S, 0.034 * S, 0.022 * S];
    for (let i = 0; i < 3; i++) {
        const bar = makeMesh(`bot_mouth_bar_${i}`, makeRoundedBox(0.032 * S, mouthHeights[i], 0.018 * S, 0.008 * S, 2, 2.5), matGlow, false);
        bar.position.set((i - 1) * 0.048 * S, -0.056 * S, eyeZ);
        headGroup.add(bar);
    }

    // Unobstructed Forehead Badge Decal
    const foreheadPlate = makeMesh('bot_forehead_plate', makeRoundedBox(0.18 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5), matTrim);
    foreheadPlate.position.set(0, L.headH * 0.34, L.headD * 0.53 + 0.006 * S);
    headGroup.add(foreheadPlate);
    const matForehead = makeCanvasDecal('mat_bot_forehead_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, h * 0.36, w * 0.24, h * 0.28);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 58px monospace';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.tag, w * 0.36, h * 0.52, w * 0.58);
    }, {
        width: 384, height: 112, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('bot_forehead_decal', foreheadPlate, matForehead, [0.15 * S, 0.038 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: headGroup });

    // Sculpted Ear Cups, Glowing Rings, Hex Bolts & Arched Headband
    const earLatheGeo = makeLatheProfile([
        [0, 0], [L.rEar * 0.96, 0], [L.rEar, 0.025 * S], [L.rEar * 0.94, L.earThick * 0.65],
        [L.rEar * 0.72, L.earThick], [0, L.earThick]
    ], 18);
    const earRingGeo = new THREE.TorusGeometry(L.rEar * 0.78, 0.013 * S, 8, 22);
    const boltGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.026 * S, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const earCup = markNamedPart(makeMesh(`bot_ear_cup_${tag}`, earLatheGeo, matTrim));
        earCup.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        earCup.position.set(sx * (L.headW * 0.5 - 0.016 * S), 0.01 * S, 0);

        const earRing = makeMesh(`bot_ear_ring_${tag}`, earRingGeo, matGlow, false);
        earRing.rotation.y = Math.PI * 0.5;
        earRing.position.set(sx * (L.headW * 0.5 + L.earThick - 0.022 * S), 0.01 * S, 0);

        const earBolt = makeMesh(`bot_ear_bolt_${tag}`, boltGeo, matHardware);
        earBolt.rotation.z = Math.PI * 0.5;
        earBolt.position.set(sx * (L.headW * 0.5 + L.earThick - 0.008 * S), 0.01 * S, 0);

        headGroup.add(earCup, earRing, earBolt);
    }
    earLatheGeo.dispose();
    earRingGeo.dispose();
    boltGeo.dispose();

    const archSpanX = L.headW * 0.5 + 0.032 * S;
    const archTopY = L.headH * 0.5 + 0.068 * S;
    const headbandGeo = makeTaperedTube([
        [-archSpanX, 0.04 * S, 0],
        [-archSpanX * 0.96, L.headH * 0.36, 0],
        [-archSpanX * 0.52, archTopY, 0],
        [0, archTopY + 0.012 * S, 0],
        [archSpanX * 0.52, archTopY, 0],
        [archSpanX * 0.96, L.headH * 0.36, 0],
        [archSpanX, 0.04 * S, 0]
    ], [0.024 * S, 0.028 * S, 0.030 * S, 0.032 * S, 0.030 * S, 0.028 * S, 0.024 * S], 22, 8, {
        profile: 'strap', aspect: 0.45, widthHint: [0, 0, 1]
    });
    const headband = markNamedPart(makeMesh('bot_headband_arch', headbandGeo, matHardware));
    headGroup.add(headband);

    // Back-3/4 Cooling Radiator Bay, Fins & Rear Serial Plate
    const rearBay = markNamedPart(makeMesh('bot_rear_bay', makeRecessedPanel(L.headW * 0.62, L.headH * 0.52, 0.048 * S, 0.032 * S, 0.028 * S, 0.007 * S), matTrim));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, 0.02 * S, -L.headD * 0.5 + 0.014 * S);
    headGroup.add(rearBay);

    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`bot_rear_fin_${i}`, makeRoundedBox(L.headW * 0.48, 0.026 * S, 0.024 * S, 0.007 * S, 2, 2.4), matHardware);
        fin.position.set(0, (i - 1) * 0.062 * S + 0.02 * S, -L.headD * 0.5 - 0.004 * S);
        headGroup.add(fin);
    }

    const rearPlate = makeMesh('bot_rear_plate', makeRoundedBox(0.22 * S, 0.058 * S, 0.020 * S, 0.008 * S, 2, 2.5), matTrim);
    rearPlate.position.set(0, -L.headH * 0.34, -L.headD * 0.5 - 0.004 * S);
    headGroup.add(rearPlate);
    const matRearDecal = makeCanvasDecal('mat_bot_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#8A99A8';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#D6E0EA';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SN-09 // CORE', 32, h * 0.52, w - 64);
    }, { width: 384, height: 112, transparent: false });
    mountSurfaceDecal('bot_rear_decal', rearPlate, matRearDecal, [0.18 * S, 0.042 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: headGroup });

    // Top-Down Crown Cap, Corner Rivets & Spinning Energy Core
    const crownCap = markNamedPart(makeMesh('bot_crown_cap', makeRoundedBox(L.headW * 0.54, 0.036 * S, L.headD * 0.52, 0.012 * S, 2, 2.5), matTrim));
    crownCap.position.set(0, L.headH * 0.5 - 0.006 * S, 0);
    headGroup.add(crownCap);

    const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    let rIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rivet = makeMesh(`bot_crown_rivet_${rIdx++}`, rivetGeo, matHardware);
            rivet.position.set(sx * L.headW * 0.21, L.headH * 0.5 + 0.010 * S, sz * L.headD * 0.19);
            headGroup.add(rivet);
        }
    }
    rivetGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headGroup, [0, L.headH * 0.5 + 0.056 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
    corePivot.add(makeMesh('bot_core_gem', coreGeo, matGlow, false));

    // Structural Antenna Variants
    let topAnchorY = L.headY + L.headH * 0.5 + 0.16 * S;
    if (antennaStyle === 'single_fin') {
        const finPts = [
            [-0.08 * S, 0], [0.10 * S, 0], [0.06 * S, 0.14 * S], [-0.05 * S, 0.17 * S]
        ];
        const finGeo = makeBeveledExtrude(finPts, 0.030 * S, 0.008 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.010 * S });
        const dorsalFin = markNamedPart(makeMesh('bot_dorsal_fin', finGeo, matHardware));
        dorsalFin.position.set(0, L.headH * 0.5 + 0.065 * S, -0.02 * S);
        const beacon = makeMesh('bot_dorsal_beacon', new THREE.SphereGeometry(0.028 * S, 12, 10), matGlow, false);
        beacon.position.set(0, L.headH * 0.5 + 0.235 * S, -0.06 * S);
        headGroup.add(dorsalFin, beacon);
        topAnchorY = L.headY + L.headH * 0.5 + 0.30 * S;
    } else {
        const bulbGeo = new THREE.SphereGeometry(0.032 * S, 12, 10);
        const podSpecs = [
            { tag: 'l', sx: 1, h: 0.24 * S, tiltX: 0.06 * S, zOff: -0.01 * S },
            { tag: 'r', sx: -1, h: 0.19 * S, tiltX: -0.05 * S, zOff: 0.01 * S }
        ];
        for (const p of podSpecs) {
            const baseX = p.sx * (L.headW * 0.5 + 0.042 * S);
            const baseY = 0.09 * S;
            const tipX = baseX + p.tiltX;
            const tipY = baseY + p.h;
            const whipGeo = makeTaperedTube([
                [baseX, baseY - 0.02 * S, p.zOff],
                [baseX + p.tiltX * 0.45, baseY + p.h * 0.5, p.zOff],
                [tipX, tipY, p.zOff]
            ], [0.020 * S, 0.013 * S, 0.009 * S], 12, 8);
            const whip = markNamedPart(makeMesh(`bot_antenna_whip_${p.tag}`, whipGeo, matHardware));
            const bulb = makeMesh(`bot_antenna_bulb_${p.tag}`, bulbGeo, matGlow, false);
            bulb.position.set(tipX, tipY + 0.018 * S, p.zOff);
            headGroup.add(whip, bulb);
        }
        bulbGeo.dispose();
        topAnchorY = L.headY + L.headH * 0.5 + 0.24 * S;

        if (antennaStyle === 'halo_array') {
            const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', headGroup, [0, L.headH * 0.5 + 0.095 * S, 0], {
                role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
                idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.7 }
            }));
            const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.22, 0, 0.14] });
            const haloGeo = new THREE.TorusGeometry(L.rRing, 0.016 * S, 8, 28);
            const haloMesh = markNamedPart(makeMesh('bot_halo_ring', haloGeo, matHardware));
            haloMesh.rotation.x = Math.PI * 0.5;
            ringOffset.add(haloMesh);
            haloGeo.dispose();

            const nodeGeo = new THREE.OctahedronGeometry(0.026 * S, 0);
            for (const sx of [-1, 1]) {
                const orb = makeMesh(`bot_orbit_node_${sx > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
                orb.position.set(sx * L.rRing, 0, 0);
                ringOffset.add(orb);
            }
            nodeGeo.dispose();
            topAnchorY = L.headY + L.headH * 0.5 + 0.32 * S;
        }
    }

    addSocket('label_anchor', animGroup, [0, topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(headGroup, { name: 'col_bot_head', type: 'box', parentNode: animGroup, layer: 'prop' });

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