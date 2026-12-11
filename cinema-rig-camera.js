// Asset: cinema_rig_camera | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Pro studio cinema camera rig on dual-tube carbon fluid-head tripod with matte box, follow focus, V-mount battery & SDI monitor.
// Controls: head_pan_pivot (Y), head_tilt_pivot (X), lever_pivot (X), lid_pivot (X French flag), monitor_pivot (X).

export const meta = {
    id: 'cinema_rig_camera',
    name: 'Cinema Rig Camera',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.62,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['studio_camera_rig', 'articulated_fluid_head', 'openable_matte_flag', 'night_telemetry_display'],
    sceneTags: ['cinema', 'camera', 'rig', 'tripod', 'creator_studio', 'filmmaking', 'studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'obsidian_cinema',
            options: ['obsidian_cinema', 'titanium_cine', 'crimson_director']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        tripodHeight: {
            type: 'number',
            group: 'proportion',
            default: 1.32,
            min: 1.05,
            max: 1.60,
            step: 0.05
        },
        hasMatteBox: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        hasFieldMonitor: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.35,
            min: 0.0,
            max: 1.0,
            step: 0.1
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Cinema Hero',
            values: {
                colorway: 'obsidian_cinema',
                accentColor: '',
                tripodHeight: 1.32,
                hasMatteBox: true,
                hasFieldMonitor: true,
                openAmount: 0.35,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Compact Run-and-Gun',
            values: {
                colorway: 'titanium_cine',
                accentColor: '',
                tripodHeight: 1.05,
                hasMatteBox: false,
                hasFieldMonitor: false,
                openAmount: 0.0,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Full Crane-Height Rig',
            values: {
                colorway: 'crimson_director',
                accentColor: '',
                tripodHeight: 1.60,
                hasMatteBox: true,
                hasFieldMonitor: true,
                openAmount: 0.85,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Night Studio Shoot',
            values: {
                colorway: 'obsidian_cinema',
                accentColor: '#FF3B4B',
                tripodHeight: 1.35,
                hasMatteBox: true,
                hasFieldMonitor: true,
                openAmount: 0.50,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Titanium Prime Rig',
            values: {
                colorway: 'titanium_cine',
                accentColor: '#00E5FF',
                tripodHeight: 1.25,
                hasMatteBox: true,
                hasFieldMonitor: false,
                openAmount: 0.20,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'studio_key_light',
        'boom_mic_stand',
        'creator_editing_desk',
        'director_monitor_cart'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cinema', 'titanium_cine', 'crimson_director'], 'obsidian_cinema');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tripodHeight = clamp(options.tripodHeight, 1.05, 1.60, 1.32);
    const hasMatteBox = options.hasMatteBox !== undefined ? Boolean(options.hasMatteBox) : true;
    const hasFieldMonitor = options.hasFieldMonitor !== undefined ? Boolean(options.hasFieldMonitor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway, accentColor, tripodHeight, hasMatteBox, hasFieldMonitor, openAmount, nightMode
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_cinema: {
            body: '#2C313A',
            carbon: '#232830',
            metal: '#A9B6C4',
            accent: '#D9383A',
            rubber: '#1E2228',
            wood: '#7A4F2B',
            glow: '#FF3B4B',
            hud: '#00E5FF'
        },
        titanium_cine: {
            body: '#5E6875',
            carbon: '#2E343E',
            metal: '#C8D3DF',
            accent: '#D4A24C',
            rubber: '#23272F',
            wood: '#8C5C36',
            glow: '#FF9E2C',
            hud: '#39F2FF'
        },
        crimson_director: {
            body: '#342B30',
            carbon: '#22242A',
            metal: '#B5C0CC',
            accent: '#C93B4B',
            rubber: '#1C1E24',
            wood: '#6E4726',
            glow: '#FF3B6B',
            hud: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cinema;
    const glowHex = resolveHex(accentColor, pal.glow);
    const hudHex = resolveHex(accentColor, pal.hud);

    const S = 1.0;
    const L = strictLayout({
        S,
        tripodH: tripodHeight * S,
        bowlY: (tripodHeight - 0.16) * S,
        panY: (tripodHeight - 0.10) * S,
        tiltYOffset: 0.075 * S,
        rFootSpread: (0.44 + (tripodHeight - 1.05) * 0.18) * S,
        rBowlTop: 0.095 * S,
        midClampY: (tripodHeight - 0.16) * 0.46 * S,
        trayY: (tripodHeight - 0.16) * 0.38 * S,
        rTray: 0.115 * S,
        bodyW: 0.155 * S,
        bodyH: 0.150 * S,
        bodyD: 0.225 * S,
        bodyCenterY: 0.185 * S,
        bodyCenterZ: -0.020 * S,
        rodY: 0.092 * S,
        rodX: 0.032 * S,
        rodZRear: -0.225 * S,
        rodZFront: hasMatteBox ? 0.340 * S : 0.265 * S,
        rRod: 0.0085 * S,
        lensY: 0.185 * S,
        lensZBase: 0.090 * S,
        lensLen: 0.215 * S,
        rLensFront: 0.056 * S,
        matteZ: 0.345 * S,
        matteW: 0.245 * S,
        matteH: 0.175 * S,
        matteD: 0.105 * S,
        monitorY: 0.375 * S,
        monitorZ: 0.065 * S,
        monitorW: 0.215 * S,
        monitorH: 0.135 * S,
        monitorD: 0.028 * S,
        smooth: roleProfile.smoothness || 2.55
    });

    const matBody = makeMat('mat_cam_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.42,
        metalness: 0.26,
        hdrMetalness: 0.52,
        microKind: 'panel_lines'
    });
    const matCarbon = makeMat('mat_cam_carbon', 'secondary_trim', {
        color: pal.carbon,
        roughness: 0.56,
        metalness: 0.14,
        hdrMetalness: 0.32,
        microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_cam_accent', 'metal_hardware', {
        color: pal.accent,
        roughness: 0.26,
        metalness: 0.52,
        hdrMetalness: 0.86
    });
    const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'knurled_grip'
    });
    const matWoodGrip = makeMat('mat_cam_wood_grip', 'wood_natural', {
        color: pal.wood,
        roughness: 0.70,
        metalness: 0.02
    });
    const matBaffle = makeMat('mat_cam_baffle', 'secondary_trim', {
        color: '#11151C',
        roughness: 0.92,
        metalness: 0.02
    });
    const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
        color: '#7EC8F2',
        roughness: 0.08,
        metalness: 0.22,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matTallyGlow = makeMat('mat_tally_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.85 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matFocusMark = makeMat('mat_focus_mark', 'emissive_core', {
        color: '#EEF5FB',
        roughness: 0.32,
        metalness: 0.04,
        emissive: '#9BE8FF',
        emissiveIntensity: nightMode ? 0.95 : 0.12,
        dayEmissive: '#9BE8FF',
        dayEmissiveIntensity: 0.12,
        nightEmissive: '#9BE8FF',
        nightEmissiveIntensity: 0.95
    });

    const matMonitorScreen = makeCanvasDecal('mat_monitor_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D131D';
        ctx.fillRect(0, 0, w, h);

        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#162436');
        grad.addColorStop(0.55, '#1D334A');
        grad.addColorStop(1, '#101B29');
        ctx.fillStyle = grad;
        ctx.fillRect(14, 14, w - 28, h - 28);

        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 2;
        ctx.strokeRect(36, 36, w - 72, h - 72);
        ctx.beginPath();
        ctx.moveTo(w / 3, 36); ctx.lineTo(w / 3, h - 36);
        ctx.moveTo((2 * w) / 3, 36); ctx.lineTo((2 * w) / 3, h - 36);
        ctx.moveTo(36, h / 3); ctx.lineTo(w - 36, h / 3);
        ctx.moveTo(36, (2 * h) / 3); ctx.lineTo(w - 36, (2 * h) / 3);
        ctx.stroke();

        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.5 - 18, h * 0.5); ctx.lineTo(w * 0.5 + 18, h * 0.5);
        ctx.moveTo(w * 0.5, h * 0.5 - 18); ctx.lineTo(w * 0.5, h * 0.5 + 18);
        ctx.stroke();

        ctx.fillStyle = '#FF3B4B';
        ctx.beginPath();
        ctx.arc(38, 30, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('REC  01:14:28:09', 56, 37, 250);
        ctx.fillStyle = '#00E5FF';
        ctx.fillText('4K RAW', w - 115, 37, 95);

        ctx.fillStyle = 'rgba(8,12,18,0.82)';
        ctx.fillRect(14, h - 54, w - 28, 40);
        ctx.fillStyle = '#E8F1F8';
        ctx.font = 'bold 17px monospace';
        ctx.fillText('24.00 FPS  180.0d  ISO 800  5600K', 26, h - 28, w - 140);

        for (let i = 0; i < 14; i++) {
            const barH = 10 + ((i * 17) % 24);
            ctx.fillStyle = i > 11 ? '#FF3B4B' : (i > 8 ? '#FF9E2C' : '#39E68B');
            ctx.fillRect(w - 108 + i * 6, h - 22 - barH, 4, barH);
        }
    }, {
        width: 512,
        height: 320,
        roughness: 0.14,
        metalness: 0.08,
        transparent: false,
        dayEmissive: hudHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: hudHex,
        nightEmissiveIntensity: 1.15
    });

    const matSideOled = makeCanvasDecal('mat_side_oled', (ctx, w, h) => {
        ctx.fillStyle = '#0B0F16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A4A5E';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, w - 8, h - 8);

        ctx.fillStyle = '#FF3B4B';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('TC 01:14:28', 16, 38, w - 32);

        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('T2.0   24FPS', 16, 76, w - 32);

        ctx.fillStyle = '#E4ECF4';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('CFX 1.8TB', 16, 112, w - 32);

        ctx.fillStyle = '#39E68B';
        ctx.fillRect(16, 126, 130, 16);
        ctx.fillStyle = '#E4ECF4';
        ctx.font = 'bold 16px monospace';
        ctx.fillText('92%', 158, 140, 80);
    }, {
        width: 256,
        height: 160,
        roughness: 0.16,
        metalness: 0.08,
        transparent: false,
        dayEmissive: hudHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: hudHex,
        nightEmissiveIntensity: 1.05
    });

    const matBatteryDecal = makeCanvasDecal('mat_battery_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A5564';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(24, 28, w - 48, 36);
        ctx.fillStyle = '#14181F';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('V-LOCK 150Wh', 36, 54, w - 72);

        ctx.fillStyle = '#C8D3DF';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('14.8V  10.2Ah', 28, 102, w - 56);
        ctx.fillText('D-TAP / USB-C', 28, 132, w - 56);

        for (let i = 0; i < 5; i++) {
            ctx.fillStyle = i < 4 ? '#39E68B' : '#3A424E';
            ctx.fillRect(28 + i * 40, 168, 30, 26);
        }
        ctx.fillStyle = '#8F9AA8';
        ctx.font = 'bold 15px monospace';
        ctx.fillText('CINE POWER CELL', 28, 224, w - 56);
    }, {
        width: 256,
        height: 256,
        roughness: 0.42,
        metalness: 0.12,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cinema;
        const g = rHex(applied.accentColor, p.glow);
        const h = rHex(applied.accentColor, p.hud);
        if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
        if (matByName.mat_cam_carbon) matByName.mat_cam_carbon.color.set(p.carbon);
        if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
        if (matByName.mat_cam_accent) matByName.mat_cam_accent.color.set(p.accent);
        if (matByName.mat_cam_wood_grip) matByName.mat_cam_wood_grip.color.set(p.wood);
        if (matByName.mat_tally_glow) {
            matByName.mat_tally_glow.color.set(g);
            setDayEmissive(matByName.mat_tally_glow, g, 0.32);
            setNightEmissive(matByName.mat_tally_glow, g, 1.85);
        }
        if (matByName.mat_focus_mark) {
            setDayEmissive(matByName.mat_focus_mark, '#9BE8FF', 0.12);
            setNightEmissive(matByName.mat_focus_mark, '#9BE8FF', 0.95);
        }
        if (matByName.mat_monitor_screen) {
            setDayEmissive(matByName.mat_monitor_screen, h, 0.28);
            setNightEmissive(matByName.mat_monitor_screen, h, 1.15);
        }
        if (matByName.mat_side_oled) {
            setDayEmissive(matByName.mat_side_oled, h, 0.25);
            setNightEmissive(matByName.mat_side_oled, h, 1.05);
        }
    });

    // ---- 1. HEAVY-DUTY DUAL-TUBE CARBON STUDIO TRIPOD ----
    const bowlGeo = makeLatheProfile([
        [0, 0],
        [0.052 * S, 0],
        [0.068 * S, 0.018 * S],
        [L.rBowlTop, 0.048 * S],
        [L.rBowlTop, 0.072 * S],
        [0.082 * S, 0.080 * S],
        [0, 0.080 * S]
    ], 16);
    const tripodBowl = markNamedPart(makeMesh('tripod_bowl_crown', bowlGeo, matBody));
    tripodBowl.position.set(0, L.bowlY - 0.020 * S, 0);
    animGroup.add(tripodBowl);
    bowlGeo.dispose();

    const tieDownGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.032 * S, 0.018 * S],
        [0.016 * S, 0.040 * S],
        [0.016 * S, 0.085 * S],
        [0, 0.085 * S]
    ], 12);
    const tieDownKnob = makeMesh('tripod_tiedown_knob', tieDownGeo, matAccent);
    tieDownKnob.position.set(0, L.bowlY - 0.098 * S, 0);
    animGroup.add(tieDownKnob);
    tieDownGeo.dispose();

    const footGeo = makeLatheProfile([
        [0, 0],
        [0.040 * S, 0],
        [0.038 * S, 0.016 * S],
        [0.022 * S, 0.036 * S],
        [0.020 * S, 0.052 * S],
        [0, 0.052 * S]
    ], 12);

    const trayGeo = makeLatheProfile([
        [0, 0],
        [0.065 * S, 0],
        [L.rTray, 0.014 * S],
        [L.rTray, 0.030 * S],
        [L.rTray - 0.012 * S, 0.030 * S],
        [L.rTray - 0.016 * S, 0.014 * S],
        [0, 0.014 * S]
    ], 16);
    const tripodTray = markNamedPart(makeMesh('tripod_accessory_tray', trayGeo, matCarbon));
    tripodTray.position.set(0, L.trayY, 0);
    animGroup.add(tripodTray);
    trayGeo.dispose();

    const legAngles = [0, (2 * Math.PI) / 3, -(2 * Math.PI) / 3];
    const legTags = ['f', 'bl', 'br'];
    const rTopAttach = L.rBowlTop * 0.94;
    const rMidSpread = rTopAttach + (L.rFootSpread - rTopAttach) * 0.54;

    for (let i = 0; i < 3; i++) {
        const ang = legAngles[i];
        const tag = legTags[i];
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const tx = Math.cos(ang);
        const tz = -Math.sin(ang);

        const footX = sx * L.rFootSpread;
        const footZ = cz * L.rFootSpread;
        const footMesh = markNamedPart(makeMesh(`tripod_foot_${tag}`, footGeo, matRubber));
        footMesh.position.set(footX, 0, footZ);
        animGroup.add(footMesh);

        const midX = sx * rMidSpread;
        const midZ = cz * rMidSpread;
        const clampMesh = makeMesh(`tripod_mid_clamp_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.048 * S, 0.042 * S, 0.008 * S, 2, 2.5)), matBody);
        clampMesh.position.set(midX, L.midClampY, midZ);
        clampMesh.rotation.y = ang;
        animGroup.add(clampMesh);

        const lockLever = makeMesh(`tripod_lock_lever_${tag}`, makeRoundedBox(0.022 * S, 0.034 * S, 0.018 * S, 0.005 * S, 1, 2.6), matAccent);
        lockLever.position.set(midX + sx * 0.024 * S, L.midClampY, midZ + cz * 0.024 * S);
        lockLever.rotation.y = ang;
        animGroup.add(lockLever);

        const topL = [sx * rTopAttach + tx * 0.022 * S, L.bowlY + 0.020 * S, cz * rTopAttach + tz * 0.022 * S];
        const topR = [sx * rTopAttach - tx * 0.022 * S, L.bowlY + 0.020 * S, cz * rTopAttach - tz * 0.022 * S];
        const midL = [midX + tx * 0.018 * S, L.midClampY + 0.010 * S, midZ + tz * 0.018 * S];
        const midR = [midX - tx * 0.018 * S, L.midClampY + 0.010 * S, midZ - tz * 0.018 * S];

        makeStrutBetween(`tripod_leg_up_l_${tag}`, topL, midL, 0.011 * S, matCarbon, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`tripod_leg_up_r_${tag}`, topR, midR, 0.011 * S, matCarbon, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`tripod_leg_low_${tag}`, [midX, L.midClampY - 0.012 * S, midZ], [footX, 0.036 * S, footZ], [0.015 * S, 0.013 * S], matCarbon, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`tripod_spreader_arm_${tag}`, [sx * (L.rTray - 0.015 * S), L.trayY + 0.012 * S, cz * (L.rTray - 0.015 * S)], [midX, L.midClampY - 0.018 * S, midZ], 0.009 * S, matMetal, { parent: animGroup, embed: 0.016 * S });
    }
    footGeo.dispose();

    // ---- 2. FLUID HEAD (PAN + TILT + PAN-BAR LEVER) ----
    const headPanPivot = markNamedPart(mountPivotAtLocal('head_pan_pivot', animGroup, [0, L.panY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));

    const panBaseGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.072 * S, 0.022 * S],
        [0.064 * S, 0.058 * S],
        [0, 0.058 * S]
    ], 16);
    const panBaseMesh = makeMesh('fluid_head_pan_base', panBaseGeo, matBody);
    panBaseMesh.position.set(0, -0.028 * S, 0);
    headPanPivot.add(panBaseMesh);
    panBaseGeo.dispose();

    const panDialGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.022 * S], [0, 0.022 * S]], 10);
    const panDial = makeMesh('fluid_head_pan_dial', panDialGeo, matAccent);
    panDial.rotation.z = -Math.PI * 0.5;
    panDial.position.set(0.062 * S, 0.005 * S, 0);
    headPanPivot.add(panDial);
    panDialGeo.dispose();

    const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', headPanPivot, [0, L.tiltYOffset, 0], {
        role: 'barrel_pitch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-55, 55] }
    }));

    const tiltCradle = markNamedPart(makeMesh('fluid_head_tilt_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.088 * S, 0.140 * S, 0.014 * S, 2, L.smooth)), matBody));
    tiltCradle.position.set(0, 0.005 * S, 0);
    headTiltPivot.add(tiltCradle);

    const tiltDragGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.034 * S, 0.024 * S], [0.026 * S, 0.032 * S], [0, 0.032 * S]], 14);
    const tiltDragDial = makeMesh('fluid_head_tilt_dial', tiltDragGeo, matRubber);
    tiltDragDial.rotation.z = -Math.PI * 0.5;
    tiltDragDial.position.set(0.068 * S, 0.005 * S, 0);
    headTiltPivot.add(tiltDragDial);
    tiltDragGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', headTiltPivot, [-0.078 * S, 0.002 * S, -0.015 * S], {
        role: 'control_lever',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 35] },
        defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [-openAmount * 0.28, 0, 0] });
    const rosetteGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.024 * S], [0, 0.024 * S]], 12);
    const panRosette = makeMesh('pan_bar_rosette', rosetteGeo, matMetal);
    panRosette.rotation.z = Math.PI * 0.5;
    panRosette.position.set(0.010 * S, 0, 0);
    leverOff.add(panRosette);
    rosetteGeo.dispose();

    const panBarPts = [
        [-0.006 * S, 0, 0],
        [-0.042 * S, -0.018 * S, -0.100 * S],
        [-0.068 * S, -0.052 * S, -0.250 * S],
        [-0.078 * S, -0.072 * S, -0.355 * S]
    ];
    const panBarTube = markNamedPart(makeMesh('pan_bar_arm', makeTaperedTube(panBarPts, [0.010 * S, 0.009 * S, 0.009 * S, 0.013 * S], 14, 10), matMetal));
    const panGripPts = [
        [-0.066 * S, -0.049 * S, -0.238 * S],
        [-0.078 * S, -0.072 * S, -0.362 * S]
    ];
    const panBarGrip = makeMesh('pan_bar_grip', makeTaperedTube(panGripPts, [0.015 * S, 0.017 * S], 8, 10), matRubber);
    leverOff.add(panBarTube, panBarGrip);

    // ---- 3. DOVETAIL BRIDGE PLATE & 15mm DUAL SUPPORT RAILS ----
    const bridgePlate = markNamedPart(makeMesh('rig_dovetail_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.032 * S, 0.250 * S, 0.007 * S, 2, L.smooth)), matMetal));
    bridgePlate.position.set(0, 0.062 * S, 0.010 * S);
    const plateLock = makeMesh('rig_plate_lock', makeRoundedBox(0.026 * S, 0.018 * S, 0.038 * S, 0.004 * S, 1, 2.5), matAccent);
    plateLock.position.set(0.064 * S, 0.062 * S, -0.025 * S);
    headTiltPivot.add(bridgePlate, plateLock);

    const railBlockFront = makeMesh('rig_rail_block_front', makeRoundedBox(0.105 * S, 0.034 * S, 0.032 * S, 0.006 * S, 2, 2.5), matBody);
    railBlockFront.position.set(0, L.rodY, 0.105 * S);
    const railBlockRear = makeMesh('rig_rail_block_rear', makeRoundedBox(0.105 * S, 0.034 * S, 0.032 * S, 0.006 * S, 2, 2.5), matBody);
    railBlockRear.position.set(0, L.rodY, -0.115 * S);
    headTiltPivot.add(railBlockFront, railBlockRear);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `rig_support_rod_${tag}`,
            [sgn * L.rodX, L.rodY, L.rodZRear],
            [sgn * L.rodX, L.rodY, L.rodZFront],
            L.rRod,
            matMetal,
            { parent: headTiltPivot, embed: 0.004 * S, radialSeg: 10 }
        );
    }

    // ---- 4. CINEMA CAMERA BODY, OPERATOR OLED & VENTS ----
    const camBody = markNamedPart(makeMesh('camera_body_main', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.016 * S, 2, L.smooth)), matBody));
    camBody.position.set(0, L.bodyCenterY, L.bodyCenterZ);
    headTiltPivot.add(camBody);

    const topCagePlate = makeMesh('camera_top_cheeseplate', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.014 * S, 0.018 * S, L.bodyD - 0.010 * S, 0.005 * S, 2, 2.5)), matMetal);
    topCagePlate.position.set(0, L.bodyCenterY + L.bodyH * 0.5 + 0.006 * S, L.bodyCenterZ);
    headTiltPivot.add(topCagePlate);

    const oledPanel = makeMesh('camera_oled_bezel', makeRecessedPanel(0.018 * S, 0.072 * S, 0.112 * S, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '+x' }), matCarbon);
    oledPanel.position.set(L.bodyW * 0.5 + 0.003 * S, L.bodyCenterY + 0.012 * S, L.bodyCenterZ - 0.015 * S);
    headTiltPivot.add(oledPanel);
    mountSurfaceDecal('camera_side_oled_decal', oledPanel, matSideOled, [0.092 * S, 0.054 * S], {
        face: '+x',
        insideRecess: true,
        recessDepth: 0.006 * S,
        surfaceOffset: 0.003 * S,
        parent: headTiltPivot
    });

    const recBtnGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.012 * S], [0, 0.012 * S]], 10);
    const recBtn = makeMesh('camera_rec_button', recBtnGeo, matAccent);
    recBtn.rotation.z = -Math.PI * 0.5;
    recBtn.position.set(L.bodyW * 0.5 - 0.002 * S, L.bodyCenterY - 0.042 * S, L.bodyCenterZ + 0.055 * S);
    headTiltPivot.add(recBtn);
    recBtnGeo.dispose();

    const ventPanel = makeMesh('camera_vent_panel', makeRecessedPanel(0.018 * S, 0.088 * S, 0.125 * S, 0.010 * S, 0.009 * S, 0.003 * S, { upAxis: '-x' }), matCarbon);
    ventPanel.position.set(-L.bodyW * 0.5 - 0.003 * S, L.bodyCenterY + 0.005 * S, L.bodyCenterZ - 0.010 * S);
    headTiltPivot.add(ventPanel);

    // ---- 5. TOP CARRY HANDLE & TALLY REC LAMP ----
    const handleTopY = L.bodyCenterY + L.bodyH * 0.5 + 0.088 * S;
    const topHandleBar = markNamedPart(makeMesh('camera_top_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.215 * S, 0.010 * S, 2, L.smooth)), matRubber));
    topHandleBar.position.set(0, handleTopY, L.bodyCenterZ + 0.012 * S);
    headTiltPivot.add(topHandleBar);
    makeStrutBetween('camera_handle_riser_f', [0, L.bodyCenterY + L.bodyH * 0.5 + 0.005 * S, L.bodyCenterZ + 0.075 * S], [0, handleTopY - 0.006 * S, L.bodyCenterZ + 0.075 * S], 0.015 * S, matMetal, { parent: headTiltPivot, embed: 0.012 * S });
    makeStrutBetween('camera_handle_riser_b', [0, L.bodyCenterY + L.bodyH * 0.5 + 0.005 * S, L.bodyCenterZ - 0.075 * S], [0, handleTopY - 0.006 * S, L.bodyCenterZ - 0.075 * S], 0.015 * S, matMetal, { parent: headTiltPivot, embed: 0.012 * S });

    const tallyHousing = makeMesh('camera_tally_housing', makeRoundedBox(0.038 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5), matBody);
    tallyHousing.position.set(0, handleTopY + 0.020 * S, L.bodyCenterZ + 0.102 * S);
    const tallyLamp = markNamedPart(makeMesh('camera_tally_led', makeRoundedBox(0.026 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4), matTallyGlow, false));
    tallyLamp.position.set(0, handleTopY + 0.020 * S, L.bodyCenterZ + 0.112 * S);
    headTiltPivot.add(tallyHousing, tallyLamp);

    // ---- 6. REAR V-MOUNT BATTERY PACK & D-TAP POWER CABLE ----
    const vmountPlate = makeMesh('battery_vmount_plate', makeRoundedBox(0.112 * S, 0.128 * S, 0.022 * S, 0.005 * S, 2, 2.5), matMetal);
    vmountPlate.position.set(0, L.bodyCenterY - 0.008 * S, L.bodyCenterZ - L.bodyD * 0.5 - 0.012 * S);
    const batteryPack = markNamedPart(makeMesh('battery_vmount_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.136 * S, 0.068 * S, 0.012 * S, 2, L.smooth)), matCarbon));
    batteryPack.position.set(0, L.bodyCenterY - 0.006 * S, L.bodyCenterZ - L.bodyD * 0.5 - 0.052 * S);
    headTiltPivot.add(vmountPlate, batteryPack);

    mountSurfaceDecal('battery_status_decal', batteryPack, matBatteryDecal, [0.082 * S, 0.102 * S], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        parent: headTiltPivot
    });

    const powerCablePts = [
        [0.048 * S, L.bodyCenterY - 0.010 * S, L.bodyCenterZ - L.bodyD * 0.5 - 0.050 * S],
        [0.088 * S, L.bodyCenterY - 0.032 * S, L.bodyCenterZ - L.bodyD * 0.5 - 0.028 * S],
        [0.072 * S, L.bodyCenterY - 0.040 * S, L.bodyCenterZ - L.bodyD * 0.5 + 0.018 * S]
    ];
    const powerCable = makeMesh('battery_dtap_cable', makeTaperedTube(powerCablePts, 0.0065 * S, 10, 8), matRubber);
    headTiltPivot.add(powerCable);

    // ---- 7. ASYMMETRIC SIDE WOODEN GRIP (-X) & FOLLOW-FOCUS WHEEL (+X) ----
    makeStrutBetween(
        'side_grip_arm',
        [-L.bodyW * 0.5 + 0.006 * S, L.bodyCenterY - 0.018 * S, L.bodyCenterZ + 0.040 * S],
        [-L.bodyW * 0.5 - 0.055 * S, L.bodyCenterY - 0.022 * S, L.bodyCenterZ + 0.065 * S],
        0.012 * S,
        matMetal,
        { parent: headTiltPivot, embed: 0.012 * S }
    );
    const sideGripGeo = makeLatheProfile([
        [0, 0],
        [0.020 * S, 0],
        [0.024 * S, 0.024 * S],
        [0.022 * S, 0.085 * S],
        [0.026 * S, 0.112 * S],
        [0.018 * S, 0.125 * S],
        [0, 0.125 * S]
    ], 12);
    const sideGrip = markNamedPart(makeMesh('camera_side_handgrip', sideGripGeo, matWoodGrip));
    sideGrip.position.set(-L.bodyW * 0.5 - 0.062 * S, L.bodyCenterY - 0.118 * S, L.bodyCenterZ + 0.068 * S);
    sideGrip.rotation.set(0.14, 0, -0.08);
    headTiltPivot.add(sideGrip);
    sideGripGeo.dispose();

    const ffBridge = makeMesh('follow_focus_bridge', makeRoundedBox(0.075 * S, 0.036 * S, 0.042 * S, 0.006 * S, 2, 2.5), matBody);
    ffBridge.position.set(0.058 * S, L.rodY + 0.016 * S, L.lensZBase + 0.112 * S);
    headTiltPivot.add(ffBridge);

    const ffWheelGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.042 * S, 0.010 * S],
        [0.042 * S, 0.028 * S],
        [0.032 * S, 0.036 * S],
        [0, 0.036 * S]
    ], 16);
    const ffWheel = markNamedPart(makeMesh('follow_focus_wheel', ffWheelGeo, matRubber));
    ffWheel.rotation.z = -Math.PI * 0.5;
    ffWheel.position.set(0.092 * S, L.rodY + 0.028 * S, L.lensZBase + 0.112 * S);
    headTiltPivot.add(ffWheel);
    ffWheelGeo.dispose();

    const ffMarkGeo = makeLatheProfile([
        [0.032 * S, 0],
        [0.039 * S, 0.004 * S],
        [0.039 * S, 0.014 * S],
        [0.032 * S, 0.014 * S],
        [0, 0.014 * S],
        [0, 0]
    ], 16);
    const ffMarkRing = makeMesh('follow_focus_mark_ring', ffMarkGeo, matFocusMark, false);
    ffMarkRing.rotation.z = -Math.PI * 0.5;
    ffMarkRing.position.set(0.116 * S, L.rodY + 0.028 * S, L.lensZBase + 0.112 * S);
    headTiltPivot.add(ffMarkRing);
    ffMarkGeo.dispose();

    // ---- 8. PL-MOUNT CINEMA PRIME LENS ----
    const lensMountGeo = makeLatheProfile([
        [0, 0],
        [0.052 * S, 0],
        [0.054 * S, 0.016 * S],
        [0.046 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 18);
    const lensMount = makeMesh('cinema_lens_pl_mount', lensMountGeo, matMetal);
    lensMount.rotation.x = Math.PI * 0.5;
    lensMount.position.set(0, L.lensY, L.lensZBase - 0.008 * S);
    headTiltPivot.add(lensMount);
    lensMountGeo.dispose();

    const lensBarrelGeo = makeLatheProfile([
        [0, 0],
        [0.046 * S, 0],
        [0.048 * S, 0.042 * S],
        [0.054 * S, 0.048 * S],
        [0.054 * S, 0.072 * S],
        [0.049 * S, 0.078 * S],
        [0.049 * S, 0.118 * S],
        [0.058 * S, 0.125 * S],
        [0.058 * S, 0.156 * S],
        [L.rLensFront, 0.164 * S],
        [L.rLensFront, L.lensLen],
        [L.rLensFront - 0.008 * S, L.lensLen],
        [L.rLensFront - 0.012 * S, L.lensLen - 0.024 * S],
        [0, L.lensLen - 0.024 * S]
    ], 22);
    const lensBarrel = markNamedPart(makeMesh('cinema_lens_barrel', lensBarrelGeo, matBody));
    lensBarrel.rotation.x = Math.PI * 0.5;
    lensBarrel.position.set(0, L.lensY, L.lensZBase + 0.016 * S);
    headTiltPivot.add(lensBarrel);
    lensBarrelGeo.dispose();

    const lensAccentRingGeo = makeLatheProfile([
        [0, 0],
        [L.rLensFront + 0.003 * S, 0],
        [L.rLensFront + 0.003 * S, 0.012 * S],
        [0, 0.012 * S]
    ], 20);
    const lensAccentRing = makeMesh('cinema_lens_accent_ring', lensAccentRingGeo, matAccent);
    lensAccentRing.rotation.x = Math.PI * 0.5;
    lensAccentRing.position.set(0, L.lensY, L.lensZBase + L.lensLen - 0.020 * S);
    headTiltPivot.add(lensAccentRing);
    lensAccentRingGeo.dispose();

    const lensBaffleGeo = makeLatheProfile([
        [0, 0],
        [L.rLensFront - 0.012 * S, 0],
        [L.rLensFront - 0.012 * S, 0.010 * S],
        [0, 0.010 * S]
    ], 18);
    const lensBaffle = makeMesh('cinema_lens_baffle', lensBaffleGeo, matBaffle);
    lensBaffle.rotation.x = Math.PI * 0.5;
    lensBaffle.position.set(0, L.lensY, L.lensZBase + L.lensLen - 0.016 * S);
    headTiltPivot.add(lensBaffle);
    lensBaffleGeo.dispose();

    const lensGlassGeo = makeLatheProfile([
        [0, 0],
        [L.rLensFront - 0.011 * S, 0],
        [L.rLensFront - 0.014 * S, 0.006 * S],
        [L.rLensFront * 0.45, 0.013 * S],
        [0, 0.015 * S]
    ], 20);
    const lensGlass = markNamedPart(makeMesh('cinema_lens_front_glass', lensGlassGeo, matGlass, false));
    lensGlass.rotation.x = Math.PI * 0.5;
    lensGlass.position.set(0, L.lensY, L.lensZBase + L.lensLen - 0.008 * S);
    headTiltPivot.add(lensGlass);
    lensGlassGeo.dispose();

    // ---- 9. OPTIONAL CLIP-ON CARBON MATTE BOX & HINGED FRENCH FLAG (lid_pivot) ----
    if (hasMatteBox) {
        const matteHood = markNamedPart(makeMesh('matte_box_hood', makeRecessedPanel(L.matteW, L.matteH, L.matteD, 0.016 * S, 0.088 * S, 0.008 * S, { upAxis: '+z' }), matCarbon));
        matteHood.position.set(0, L.lensY, L.matteZ);
        headTiltPivot.add(matteHood);

        makeStrutBetween('matte_box_rail_stem', [0, L.rodY, L.matteZ - 0.025 * S], [0, L.lensY - L.matteH * 0.5 + 0.008 * S, L.matteZ - 0.025 * S], 0.013 * S, matMetal, { parent: headTiltPivot, embed: 0.012 * S });

        const filterKnobGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.018 * S], [0, 0.018 * S]], 10);
        for (const sx of [-1, 1]) {
            const fKnob = makeMesh(`matte_filter_knob_${sx > 0 ? 'l' : 'r'}`, filterKnobGeo, matAccent);
            fKnob.position.set(sx * 0.068 * S, L.lensY + L.matteH * 0.5 - 0.002 * S, L.matteZ - 0.026 * S);
            headTiltPivot.add(fKnob);

            const sideFlag = makeMesh(`matte_side_flag_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.008 * S, L.matteH * 0.86, 0.095 * S, 0.003 * S, 1, 2.5), matCarbon);
            sideFlag.position.set(sx * (L.matteW * 0.5 + 0.012 * S), L.lensY, L.matteZ + L.matteD * 0.5 + 0.032 * S);
            sideFlag.rotation.y = sx * 0.28;
            headTiltPivot.add(sideFlag);
        }
        filterKnobGeo.dispose();

        const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', headTiltPivot, [0, L.lensY + L.matteH * 0.5, L.matteZ + L.matteD * 0.5 - 0.006 * S], {
            role: 'lid_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-95, 0] },
            defaultOpenRatio: openAmount
        }));
        const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });
        const topFlag = markNamedPart(makeMesh('matte_box_french_flag', makeRoundedBox(L.matteW + 0.012 * S, 0.008 * S, 0.118 * S, 0.003 * S, 1, 2.5), matCarbon));
        topFlag.position.set(0, 0.004 * S, 0.056 * S);
        const flagHingeBar = makeMesh('matte_flag_hinge_bar', makeRoundedBox(L.matteW * 0.72, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matMetal);
        flagHingeBar.position.set(0, 0.002 * S, 0);
        lidOff.add(topFlag, flagHingeBar);
    }

    // ---- 10. OPTIONAL ARTICULATED 7" SDI FIELD MONITOR ----
    if (hasFieldMonitor) {
        makeStrutBetween(
            'monitor_magic_arm_low',
            [0.015 * S, handleTopY + 0.008 * S, L.bodyCenterZ + 0.068 * S],
            [0.008 * S, L.monitorY - 0.068 * S, L.monitorZ + 0.006 * S],
            0.011 * S,
            matMetal,
            { parent: headTiltPivot, embed: 0.012 * S }
        );

        const monitorPivot = markNamedPart(mountPivotAtLocal('monitor_pivot', headTiltPivot, [0, L.monitorY - 0.062 * S, L.monitorZ], {
            role: 'visor_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-45, 35] },
            defaultOpenRatio: openAmount
        }));
        const monOff = makeOffsetGroup(monitorPivot, 'monitor_tilt_offset', { rot: [(-0.20 + openAmount * 0.34), 0, 0] });

        const monBody = markNamedPart(makeMesh('field_monitor_chassis', makeRecessedPanel(L.monitorW, L.monitorH, L.monitorD, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }), matBody));
        monBody.position.set(0, 0.068 * S, 0);
        monOff.add(monBody);

        mountSurfaceDecal('field_monitor_hud_decal', monBody, matMonitorScreen, [L.monitorW - 0.034 * S, L.monitorH - 0.032 * S], {
            face: '-z',
            insideRecess: true,
            recessDepth: 0.009 * S,
            surfaceOffset: 0.003 * S,
            parent: monOff
        });

        const monHoodTop = makeMesh('field_monitor_sunhood', makeRoundedBox(L.monitorW + 0.008 * S, 0.008 * S, 0.056 * S, 0.003 * S, 1, 2.5), matRubber);
        monHoodTop.position.set(0, 0.068 * S + L.monitorH * 0.5 + 0.003 * S, -0.026 * S);
        const monBackBatt = makeMesh('field_monitor_rear_npf', makeRoundedBox(0.068 * S, 0.046 * S, 0.024 * S, 0.006 * S, 2, 2.5), matCarbon);
        monBackBatt.position.set(0, 0.068 * S, L.monitorD * 0.5 + 0.010 * S);
        monOff.add(monHoodTop, monBackBatt);

        const sdiPts = [
            [-0.072 * S, L.monitorY - 0.042 * S, L.monitorZ + 0.010 * S],
            [-0.098 * S, L.bodyCenterY + 0.092 * S, L.bodyCenterZ - 0.048 * S],
            [-0.062 * S, L.bodyCenterY + 0.018 * S, L.bodyCenterZ - L.bodyD * 0.5 + 0.008 * S]
        ];
        const sdiCable = makeMesh('monitor_sdi_cable', makeTaperedTube(sdiPts, 0.0055 * S, 12, 8), matRubber);
        headTiltPivot.add(sdiCable);
    }

    // ---- 11. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('top_stack', headTiltPivot, [0, handleTopY + 0.018 * S, L.bodyCenterZ - 0.020 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', animGroup, [0, L.trayY + 0.018 * S, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });
    addSocket('monitor_slot', headTiltPivot, [0, handleTopY + 0.018 * S, L.bodyCenterZ + 0.068 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([tripodBowl, tripodTray], { name: 'col_tripod_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([camBody, lensBarrel, batteryPack], { name: 'col_camera_head', type: 'box', parentNode: headTiltPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}