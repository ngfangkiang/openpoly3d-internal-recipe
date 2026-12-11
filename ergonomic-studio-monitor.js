// Asset: ergonomic_studio_monitor | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'ergonomic_studio_monitor',
    name: 'Ergonomic Studio Monitor',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'tabletop',
        clearanceRadius: 0.48,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['workstation_display', 'tilt_swivel_stand', 'height_adjustable', 'night_backlight'],
    sceneTags: ['monitor', 'display', 'screen', 'office', 'workstation', 'tech', 'studio', 'apple_minimal_saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'silver_aluminum',
            options: ['silver_aluminum', 'space_graphite', 'retro_cream']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        aspectMode: {
            type: 'select',
            group: 'proportion',
            default: 'widescreen_16_9',
            options: ['standard_4_3', 'widescreen_16_9', 'ultrawide_21_9']
        },
        hasLightbarAndCam: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        tiltAngle: {
            type: 'number',
            group: 'state',
            default: 0.12,
            min: -0.25,
            max: 0.40,
            step: 0.05
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.20,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Silver Studio 27"',
            values: {
                colorway: 'silver_aluminum',
                accentColor: '',
                aspectMode: 'widescreen_16_9',
                hasLightbarAndCam: true,
                tiltAngle: 0.12,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact 4:3 Desk Display',
            values: {
                colorway: 'space_graphite',
                accentColor: '',
                aspectMode: 'standard_4_3',
                hasLightbarAndCam: false,
                tiltAngle: 0.05,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Ultrawide Creator Rig',
            values: {
                colorway: 'space_graphite',
                accentColor: '#FF9E2C',
                aspectMode: 'ultrawide_21_9',
                hasLightbarAndCam: true,
                tiltAngle: 0.18,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Mode Dark Studio',
            values: {
                colorway: 'space_graphite',
                accentColor: '#00E5FF',
                aspectMode: 'widescreen_16_9',
                hasLightbarAndCam: true,
                tiltAngle: 0.22,
                nightMode: true,
                scale: 1.05
            }
        },
        alt_silhouette: {
            label: 'Clean Retro Ultrawide',
            values: {
                colorway: 'retro_cream',
                accentColor: '#FF9E2C',
                aspectMode: 'ultrawide_21_9',
                hasLightbarAndCam: false,
                tiltAngle: -0.10,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'mechanical_pro_keyboard',
        'ergonomic_wireless_mouse',
        'studio_desk_speaker_pair',
        'artisan_sit_stand_desk'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_aluminum', 'space_graphite', 'retro_cream'], 'silver_aluminum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const aspectMode = pick(options.aspectMode, ['standard_4_3', 'widescreen_16_9', 'ultrawide_21_9'], 'widescreen_16_9');
    const hasLightbarAndCam = options.hasLightbarAndCam !== undefined ? Boolean(options.hasLightbarAndCam) : true;
    const tiltAngle = clamp(options.tiltAngle, -0.25, 0.40, 0.12);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, aspectMode, hasLightbarAndCam, tiltAngle, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        silver_aluminum: {
            chassis: '#CFD6DE',
            stand: '#BCC6D2',
            bezel: '#22262E',
            rubber: '#2B3038',
            chrome: '#DCE4EC',
            accent: '#00E5FF',
            lightbar: '#FFF4DC',
            uiBg: '#161B26',
            uiCard: '#232C3D',
            uiPrimary: '#38BDF8',
            uiSecondary: '#F59E0B',
            chassisRough: 0.28,
            chassisMetal: 0.54
        },
        space_graphite: {
            chassis: '#3B424D',
            stand: '#4E5766',
            bezel: '#191D24',
            rubber: '#1E2228',
            chrome: '#B8C4D0',
            accent: '#00E5FF',
            lightbar: '#E8F6FF',
            uiBg: '#111622',
            uiCard: '#1F2838',
            uiPrimary: '#00E5FF',
            uiSecondary: '#FF3B6B',
            chassisRough: 0.32,
            chassisMetal: 0.52
        },
        retro_cream: {
            chassis: '#E5DBC8',
            stand: '#B8C2CC',
            bezel: '#353A42',
            rubber: '#3C3A36',
            chrome: '#D4A24C',
            accent: '#FF9E2C',
            lightbar: '#FFE8B8',
            uiBg: '#1C2526',
            uiCard: '#2A3739',
            uiPrimary: '#FF9E2C',
            uiSecondary: '#56A846',
            chassisRough: 0.44,
            chassisMetal: 0.08
        }
    };
    const pal = PALETTES[colorway] || PALETTES.silver_aluminum;
    const glowHex = resolveHex(accentColor, pal.accent);

    const widthByAspect = {
        standard_4_3: 0.50,
        widescreen_16_9: 0.64,
        ultrawide_21_9: 0.82
    };
    const screenWBase = widthByAspect[aspectMode] || 0.64;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.55,
        screenW: screenWBase * S,
        screenH: 0.37 * S,
        chinH: 0.036 * S,
        panelTotalH: (0.37 + 0.036) * S,
        panelD: 0.040 * S,
        bezelD: 0.016 * S,
        bezelBorder: 0.018 * S,
        baseW: Math.max(0.28, screenWBase * 0.44) * S,
        baseD: 0.23 * S,
        baseH: 0.016 * S,
        footH: 0.005 * S,
        columnW: 0.086 * S,
        columnD: 0.030 * S,
        columnH: 0.42 * S,
        columnZ: -0.055 * S,
        carriageY: 0.33 * S,
        carriageStroke: 0.065 * S,
        neckLen: 0.056 * S,
        knuckleFwd: 0.022 * S,
        panelLocalZ: 0.028 * S,
        vesaW: 0.115 * S,
        vesaH: 0.115 * S,
        rFoot: 0.014 * S,
        rScrew: 0.0065 * S,
        rKnuckle: 0.018 * S,
        rLens: 0.011 * S,
        rLightbar: 0.011 * S
    });

    const matChassis = makeMat('mat_monitor_chassis', 'primary_surface', {
        color: pal.chassis,
        roughness: pal.chassisRough,
        metalness: pal.chassisMetal,
        hdrMetalness: colorway === 'retro_cream' ? 0.14 : 0.88,
        aoMode: 'cool'
    });
    const matStand = makeMat('mat_monitor_stand', 'metal_hardware', {
        color: pal.stand,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matBezel = makeMat('mat_monitor_bezel', 'secondary_trim', {
        color: pal.bezel,
        roughness: 0.56,
        metalness: 0.06,
        microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_monitor_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matChrome = makeMat('mat_monitor_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matGlassLens = makeMat('mat_monitor_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.08,
        metalness: 0.20,
        transparent: true,
        opacity: 0.36,
        depthWrite: false
    });
    const matGlow = makeMat('mat_monitor_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matLightbarGlow = makeMat('mat_monitor_lightbar_glow', 'emissive_core', {
        color: pal.lightbar,
        roughness: 0.16,
        metalness: 0.02,
        emissive: pal.lightbar,
        emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: pal.lightbar,
        dayEmissiveIntensity: 0.28,
        nightEmissive: pal.lightbar,
        nightEmissiveIntensity: 1.40
    });

    const matScreenUI = makeCanvasDecal('mat_monitor_screen_ui', (ctx, w, h) => {
        ctx.fillStyle = pal.uiBg;
        ctx.fillRect(0, 0, w, h);

        // Top studio menu bar
        ctx.fillStyle = '#0D111A';
        ctx.fillRect(0, 0, w, 34);
        const dotColors = ['#FF5F56', '#FFBD2E', '#27C93F'];
        for (let i = 0; i < 3; i++) {
            ctx.fillStyle = dotColors[i];
            ctx.beginPath();
            ctx.arc(20 + i * 18, 17, 5, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText('OPENPOLY STUDIO 3D  ·  SCENE VIEWPORT', 84, 22, w - 160);
        ctx.fillStyle = pal.uiPrimary;
        ctx.fillText('60 FPS', w - 66, 22, 54);

        // Left sidebar tool inspector
        ctx.fillStyle = pal.uiCard;
        ctx.fillRect(14, 46, 118, h - 134);
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('HIERARCHY', 24, 68, 98);
        const layers = ['Studio_Root', 'Camera_Hero', 'Key_Light', 'Mesh_Chassis', 'PBR_Shaders'];
        for (let i = 0; i < layers.length; i++) {
            ctx.fillStyle = i === 3 ? pal.uiPrimary : '#334155';
            ctx.fillRect(22, 80 + i * 28, 102, 22);
            ctx.fillStyle = i === 3 ? '#0B1120' : '#CBD5E1';
            ctx.font = '11px monospace';
            ctx.fillText(layers[i], 28, 95 + i * 28, 90);
        }

        // Center 3D viewport card with stylized wireframe cube & axis grid
        const vpX = 144, vpY = 46, vpW = w - 284, vpH = h - 134;
        ctx.fillStyle = '#121826';
        ctx.fillRect(vpX, vpY, vpW, vpH);
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 1;
        for (let gx = vpX + 24; gx < vpX + vpW; gx += 28) {
            ctx.beginPath(); ctx.moveTo(gx, vpY); ctx.lineTo(gx, vpY + vpH); ctx.stroke();
        }
        for (let gy = vpY + 24; gy < vpY + vpH; gy += 28) {
            ctx.beginPath(); ctx.moveTo(vpX, gy); ctx.lineTo(vpX + vpW, gy); ctx.stroke();
        }
        const cx = vpX + vpW * 0.5, cy = vpY + vpH * 0.52, rHex = Math.min(vpW, vpH) * 0.28;
        ctx.strokeStyle = pal.uiPrimary;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
            const ang = (k * Math.PI) / 3 - Math.PI / 6;
            const px = cx + Math.cos(ang) * rHex;
            const py = cy + Math.sin(ang) * rHex;
            if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        for (let k = 0; k < 6; k += 2) {
            const ang = (k * Math.PI) / 3 - Math.PI / 6;
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(ang) * rHex, cy + Math.sin(ang) * rHex);
        }
        ctx.stroke();

        // Right telemetry & color wheel panel
        const rpX = w - 128;
        ctx.fillStyle = pal.uiCard;
        ctx.fillRect(rpX, 46, 114, h - 134);
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('COLOR GRADE', rpX + 10, 68, 94);
        ctx.strokeStyle = pal.uiSecondary;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(rpX + 57, 118, 28, 0, Math.PI * 1.65);
        ctx.stroke();
        ctx.strokeStyle = pal.uiPrimary;
        ctx.beginPath();
        ctx.arc(rpX + 57, 118, 18, Math.PI * 0.4, Math.PI * 1.85);
        ctx.stroke();
        for (let b = 0; b < 4; b++) {
            const barY = 166 + b * 22;
            ctx.fillStyle = '#334155';
            ctx.fillRect(rpX + 12, barY, 90, 10);
            ctx.fillStyle = b % 2 === 0 ? pal.uiPrimary : pal.uiSecondary;
            ctx.fillRect(rpX + 12, barY, 34 + b * 14, 10);
        }

        // Bottom timeline strip
        ctx.fillStyle = pal.uiCard;
        ctx.fillRect(14, h - 76, w - 28, 62);
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('TIMELINE  00:04:18', 24, h - 56, 160);
        ctx.fillStyle = pal.uiPrimary;
        ctx.fillRect(24, h - 44, (w - 56) * 0.56, 10);
        ctx.fillStyle = pal.uiSecondary;
        ctx.fillRect(88, h - 28, (w - 56) * 0.38, 10);
    }, {
        width: 512,
        height: 320,
        transparent: false,
        roughness: 0.14,
        metalness: 0.04,
        emissive: '#FFFFFF',
        emissiveIntensity: nightMode ? 1.05 : 0.32,
        dayEmissive: '#FFFFFF',
        dayEmissiveIntensity: 0.32,
        nightEmissive: '#FFFFFF',
        nightEmissiveIntensity: 1.05
    });

    const matRearBadge = makeCanvasDecal('mat_monitor_rear_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B323D';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#CFD6DE';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#CFD6DE';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP', w * 0.5, h * 0.52, w * 0.62);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.28,
        metalness: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_aluminum;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_monitor_chassis) {
            matByName.mat_monitor_chassis.color.set(p.chassis);
            setBasePbr(matByName.mat_monitor_chassis, {
                roughness: p.chassisRough,
                metalness: p.chassisMetal,
                hdrMetalness: applied.colorway === 'retro_cream' ? 0.14 : 0.88
            });
        }
        if (matByName.mat_monitor_stand) matByName.mat_monitor_stand.color.set(p.stand);
        if (matByName.mat_monitor_bezel) matByName.mat_monitor_bezel.color.set(p.bezel);
        if (matByName.mat_monitor_rubber) matByName.mat_monitor_rubber.color.set(p.rubber);
        if (matByName.mat_monitor_chrome) matByName.mat_monitor_chrome.color.set(p.chrome);
        if (matByName.mat_monitor_glow) {
            matByName.mat_monitor_glow.color.set(g);
            setDayEmissive(matByName.mat_monitor_glow, g, 0.24);
            setNightEmissive(matByName.mat_monitor_glow, g, 1.55);
        }
        if (matByName.mat_monitor_lightbar_glow) {
            matByName.mat_monitor_lightbar_glow.color.set(p.lightbar);
            setDayEmissive(matByName.mat_monitor_lightbar_glow, p.lightbar, 0.28);
            setNightEmissive(matByName.mat_monitor_lightbar_glow, p.lightbar, 1.40);
        }
        if (matByName.mat_monitor_screen_ui) {
            setDayEmissive(matByName.mat_monitor_screen_ui, '#FFFFFF', 0.32);
            setNightEmissive(matByName.mat_monitor_screen_ui, '#FFFFFF', 1.05);
        }
    });

    // ---- 1. Sculpted CNC Base & Anti-Slip Rubber Feet ----
    const baseGroup = makeGroup('monitor_stand_base_group');
    animGroup.add(baseGroup);

    const footGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot * 0.92, L.footH],
        [0, L.footH]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`monitor_rubber_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.5 - 0.032 * S), 0, sz * (L.baseD * 0.5 - 0.028 * S));
            baseGroup.add(foot);
        }
    }
    footGeo.dispose();

    const baseY = L.footH + L.baseH * 0.5 - 0.002 * S;
    const basePlate = markNamedPart(makeMesh(
        'monitor_base_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.008 * S, 2, L.smooth, 0.95)),
        matStand
    ));
    basePlate.position.set(0, baseY, 0);
    baseGroup.add(basePlate);

    const basePlinth = makeMesh(
        'monitor_base_plinth',
        makeRoundedBox(L.baseW - 0.032 * S, 0.007 * S, L.baseD - 0.032 * S, 0.004 * S, 2, 2.6),
        matChassis
    );
    basePlinth.position.set(0, L.footH + L.baseH + 0.001 * S, 0);
    baseGroup.add(basePlinth);

    // ---- 2. Sculpted Vertical Stand Column + Cable Grommet + Slide Track ----
    const colBaseY = L.footH + L.baseH * 0.6;
    const colCenterY = colBaseY + L.columnH * 0.5;
    const standColumn = markNamedPart(makeMesh(
        'monitor_stand_column',
        bakeConvexEdgeHighlight(makeRoundedBox(L.columnW, L.columnH, L.columnD, 0.009 * S, 2, L.smooth, 0.92)),
        matStand
    ));
    standColumn.position.set(0, colCenterY, L.columnZ);
    baseGroup.add(standColumn);

    const colCap = makeMesh(
        'monitor_column_cap',
        makeRoundedBox(L.columnW * 0.88, 0.010 * S, L.columnD * 0.86, 0.004 * S, 1, 2.5),
        matBezel
    );
    colCap.position.set(0, colBaseY + L.columnH + 0.002 * S, L.columnZ);
    baseGroup.add(colCap);

    // Front vertical height-adjust slide rail
    const slideRail = makeMesh(
        'monitor_column_slide_rail',
        makeRoundedBox(L.columnW * 0.34, L.columnH * 0.56, 0.008 * S, 0.003 * S, 1, 2.6),
        matBezel
    );
    slideRail.position.set(0, colBaseY + L.columnH * 0.62, L.columnZ + L.columnD * 0.5 + 0.002 * S);
    baseGroup.add(slideRail);

    // Sculpted cable-routing grommet collar on lower column
    const grommetY = colBaseY + L.columnH * 0.24;
    const grommetFront = makeMesh(
        'monitor_cable_grommet_front',
        makeRecessedPanel(L.columnW * 0.52, 0.056 * S, 0.012 * S, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '+z' }),
        matRubber
    );
    grommetFront.position.set(0, grommetY, L.columnZ + L.columnD * 0.5 + 0.003 * S);
    const grommetRear = makeMesh(
        'monitor_cable_grommet_rear',
        makeRecessedPanel(L.columnW * 0.52, 0.056 * S, 0.012 * S, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' }),
        matRubber
    );
    grommetRear.position.set(0, grommetY, L.columnZ - L.columnD * 0.5 - 0.003 * S);
    baseGroup.add(grommetFront, grommetRear);

    // ---- 3. Articulated Height Carriage -> Swivel Pivot -> Tilt Pivot ----
    const carriagePivot = markNamedPart(mountPivotAtLocal(
        'stand_carriage_pivot',
        animGroup,
        [0, L.carriageY, L.columnZ + L.columnD * 0.5],
        {
            role: 'height_slide',
            kind: 'prismatic_slide',
            axes: ['y'],
            limitsMeters: { y: [-L.carriageStroke, L.carriageStroke] },
            defaultOpenRatio: 0.5
        }
    ));

    const carriageSleeve = markNamedPart(makeMesh(
        'monitor_carriage_sleeve',
        bakeConvexEdgeHighlight(makeRoundedBox(L.columnW + 0.018 * S, 0.072 * S, L.columnD + 0.016 * S, 0.008 * S, 2, 2.5)),
        matChassis
    ));
    carriageSleeve.position.set(0, 0, -L.columnD * 0.5);
    carriagePivot.add(carriageSleeve);

    const neckArm = makeMesh(
        'monitor_carriage_neck',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, L.neckLen + 0.018 * S, 0.008 * S, 2, 2.5)),
        matStand
    );
    neckArm.position.set(0, 0, L.neckLen * 0.5);
    carriagePivot.add(neckArm);

    const swivelPivot = markNamedPart(mountPivotAtLocal(
        'monitor_swivel_pivot',
        carriagePivot,
        [0, 0, L.neckLen],
        {
            role: 'display_swivel',
            kind: 'rigid_pivot',
            order: 'YXZ',
            axes: ['y'],
            limitsDeg: { y: [-35, 35] }
        }
    ));

    const knuckleGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rKnuckle, -0.022 * S],
        [L.rKnuckle * 1.06, 0],
        [L.rKnuckle, 0.022 * S],
        [0, 0.022 * S]
    ], 14);
    const swivelKnuckle = markNamedPart(makeMesh('monitor_swivel_knuckle', knuckleGeo, matChrome));
    swivelPivot.add(swivelKnuckle);
    knuckleGeo.dispose();

    for (const sgn of [-1, 1]) {
        const ear = makeMesh(
            `monitor_hinge_ear_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.010 * S, 0.036 * S, L.knuckleFwd + 0.016 * S, 0.003 * S, 1, 2.5),
            matStand
        );
        ear.position.set(sgn * 0.024 * S, 0, L.knuckleFwd * 0.5);
        swivelPivot.add(ear);
    }

    const tiltPivot = markNamedPart(mountPivotAtLocal(
        'screen_tilt_pivot',
        swivelPivot,
        [0, 0, L.knuckleFwd],
        {
            role: 'display_tilt',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-20, 28] }
        }
    ));

    // Sink preview tilt angle into makeOffsetGroup so screen_tilt_pivot stays strictly zeroed
    const screenOff = makeOffsetGroup(tiltPivot, 'screen_tilt_offset', { rot: [-tiltAngle, 0, 0] });

    // Horizontal tilt axle pin
    const pinGeo = makeLatheProfile([
        [0, -0.032 * S],
        [0.008 * S, -0.032 * S],
        [0.008 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 10);
    const tiltPin = makeMesh('monitor_tilt_axle_pin', pinGeo, matChrome);
    tiltPin.rotation.z = Math.PI * 0.5;
    screenOff.add(tiltPin);
    pinGeo.dispose();

    // ---- 4. VESA Quick-Release Plate + Sculpted Display Housing ----
    const vesaPlate = markNamedPart(makeMesh(
        'monitor_vesa_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.vesaW, L.vesaH, 0.014 * S, 0.005 * S, 2, 2.6)),
        matBezel
    ));
    vesaPlate.position.set(0, 0, 0.006 * S);
    screenOff.add(vesaPlate);

    const screwGeo = makeLatheProfile([
        [0, 0],
        [L.rScrew, 0],
        [L.rScrew, 0.005 * S],
        [L.rScrew * 0.75, 0.007 * S],
        [0, 0.007 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`monitor_vesa_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matChrome);
            screw.rotation.x = -Math.PI * 0.5;
            screw.position.set(sx * L.vesaW * 0.38, sy * L.vesaH * 0.38, -0.001 * S);
            screenOff.add(screw);
        }
    }
    screwGeo.dispose();

    // Primary tapered rear housing
    const rearShell = markNamedPart(makeMesh(
        'monitor_rear_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(L.screenW, L.panelTotalH, L.panelD, 0.014 * S, 3, L.smooth, 0.94)),
        matChassis
    ));
    rearShell.position.set(0, 0, L.panelLocalZ);
    screenOff.add(rearShell);

    // Front recessed bezel proud of rear shell to guarantee zero coplanar Z-fighting
    const bezelCenterZ = L.panelLocalZ + L.panelD * 0.5 + L.bezelD * 0.5 - 0.004 * S;
    const frontBezel = markNamedPart(makeMesh(
        'monitor_front_bezel',
        makeRecessedPanel(
            L.screenW - 0.008 * S,
            L.panelTotalH - 0.008 * S,
            L.bezelD,
            L.bezelBorder,
            L.bezelD * 0.62,
            0.004 * S,
            { upAxis: '+z' }
        ),
        matBezel
    ));
    frontBezel.position.set(0, 0, bezelCenterZ);
    screenOff.add(frontBezel);

    // Display backing plate seated cleanly inside the front bezel recess
    const innerScreenW = L.screenW - L.bezelBorder * 2.2 - 0.012 * S;
    const innerScreenH = L.screenH - L.bezelBorder * 1.4 - 0.008 * S;
    const screenOffsetY = L.chinH * 0.42;
    const screenPlateZ = bezelCenterZ + L.bezelD * 0.5 - 0.006 * S;
    const screenPlate = markNamedPart(makeMesh(
        'monitor_screen_plate',
        makeRoundedBox(innerScreenW, innerScreenH, 0.006 * S, 0.002 * S, 1, 2.6),
        matBezel
    ));
    screenPlate.position.set(0, screenOffsetY, screenPlateZ);
    screenOff.add(screenPlate);

    mountSurfaceDecal(
        'monitor_screen_ui_decal',
        screenPlate,
        matScreenUI,
        [innerScreenW * 0.98, innerScreenH * 0.98],
        { face: '+z', surfaceOffset: 0.0035, parent: screenOff }
    );

    // Distinctive studio chin bar, power LED & tactile OSD buttons
    const chinY = -L.panelTotalH * 0.5 + L.chinH * 0.56;
    const chinBar = markNamedPart(makeMesh(
        'monitor_chin_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.screenW - 0.022 * S, L.chinH * 0.72, 0.008 * S, 0.003 * S, 2, 2.6)),
        matChassis
    ));
    chinBar.position.set(0, chinY, bezelCenterZ + L.bezelD * 0.5 + 0.002 * S);
    screenOff.add(chinBar);

    const powerLed = makeMesh(
        'monitor_power_led',
        makeRoundedBox(0.014 * S, 0.004 * S, 0.004 * S, 0.0015 * S, 1, 2.5),
        matGlow,
        false
    );
    powerLed.position.set(-L.screenW * 0.42, chinY, bezelCenterZ + L.bezelD * 0.5 + 0.006 * S);
    screenOff.add(powerLed);

    for (let i = 0; i < 3; i++) {
        const osdBtn = makeMesh(
            `monitor_osd_btn_${i + 1}`,
            makeRoundedBox(0.010 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.5),
            matRubber
        );
        osdBtn.position.set(-L.screenW * 0.34 + i * 0.018 * S, -L.panelTotalH * 0.5 - 0.001 * S, L.panelLocalZ + 0.006 * S);
        screenOff.add(osdBtn);
    }

    // ---- 5. Rich Back-3/4 Detail: Recessed I/O Port Bay, Louvers, Bias Light & Badge ----
    const rearFaceZ = L.panelLocalZ - L.panelD * 0.5;
    const ioBayW = Math.min(0.22 * S, L.screenW * 0.36);
    const ioBay = markNamedPart(makeMesh(
        'monitor_rear_io_bay',
        makeRecessedPanel(ioBayW, 0.044 * S, 0.014 * S, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: '-z' }),
        matBezel
    ));
    ioBay.position.set(0, -L.panelTotalH * 0.32, rearFaceZ - 0.003 * S);
    screenOff.add(ioBay);

    for (let p = 0; p < 4; p++) {
        const px = -ioBayW * 0.32 + p * (ioBayW * 0.215);
        const portShield = makeMesh(
            `monitor_io_port_${p + 1}`,
            makeRoundedBox(p === 0 ? 0.020 * S : 0.014 * S, 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.6),
            p === 0 ? matRubber : matChrome
        );
        portShield.position.set(px, -L.panelTotalH * 0.32, rearFaceZ - 0.005 * S);
        screenOff.add(portShield);
    }

    // Upper rear cooling louvers
    const ventW = L.screenW * 0.52;
    const ventY = L.panelTotalH * 0.33;
    const ventSlot = makeMesh(
        'monitor_rear_vent_slot',
        makeRoundedBox(ventW, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.5),
        matBezel
    );
    ventSlot.position.set(0, ventY, rearFaceZ - 0.002 * S);
    screenOff.add(ventSlot);

    for (let v = 0; v < 4; v++) {
        const louver = makeMesh(
            `monitor_rear_louver_${v + 1}`,
            makeRoundedBox(ventW - 0.014 * S, 0.004 * S, 0.006 * S, 0.0015 * S, 1, 2.5),
            matStand
        );
        louver.position.set(0, ventY - 0.011 * S + v * 0.0074 * S, rearFaceZ - 0.006 * S);
        screenOff.add(louver);
    }

    // Localized rear ambient bias-light strip (night glow focal accent)
    const biasLight = markNamedPart(makeMesh(
        'monitor_rear_bias_light',
        makeRoundedBox(L.screenW * 0.44, 0.008 * S, 0.006 * S, 0.003 * S, 1, 2.5),
        matGlow,
        false
    ));
    biasLight.position.set(0, L.panelTotalH * 0.21, rearFaceZ - 0.004 * S);
    screenOff.add(biasLight);

    // Circular rear CNC brand badge
    mountSurfaceDecal(
        'monitor_rear_badge_decal',
        rearShell,
        matRearBadge,
        [0.056 * S, 0.056 * S],
        { face: '-z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.025 * S], parent: screenOff }
    );

    // ---- 6. Structure Knob: Studio Lightbar, 4K Magnetic Webcam & Side USB-C Hub ----
    if (hasLightbarAndCam) {
        const topRimY = L.panelTotalH * 0.5;
        const barLen = Math.min(0.42 * S, L.screenW * 0.62);

        // Counterweight saddle clamp seated flush on top bezel
        const barClamp = markNamedPart(makeMesh(
            'monitor_lightbar_clamp',
            bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, L.panelD + 0.036 * S, 0.007 * S, 2, 2.5)),
            matBezel
        ));
        barClamp.position.set(0, topRimY + 0.009 * S, L.panelLocalZ - 0.004 * S);
        screenOff.add(barClamp);

        const barCounterweight = makeMesh(
            'monitor_lightbar_weight',
            makeRoundedBox(0.052 * S, 0.040 * S, 0.026 * S, 0.008 * S, 2, 2.5),
            matStand
        );
        barCounterweight.position.set(0, topRimY - 0.012 * S, rearFaceZ - 0.014 * S);
        screenOff.add(barCounterweight);

        // Sleek cylindrical LED lightbar spanning across the front-top edge
        const barTubeGeo = makeLatheProfile([
            [0, -barLen * 0.5],
            [L.rLightbar * 0.85, -barLen * 0.5],
            [L.rLightbar, -barLen * 0.46],
            [L.rLightbar, barLen * 0.46],
            [L.rLightbar * 0.85, barLen * 0.5],
            [0, barLen * 0.5]
        ], 14);
        const lightbarTube = markNamedPart(makeMesh('monitor_lightbar_tube', barTubeGeo, matBezel));
        lightbarTube.rotation.z = Math.PI * 0.5;
        lightbarTube.position.set(0, topRimY + 0.020 * S, bezelCenterZ + L.bezelD * 0.5 + 0.014 * S);
        screenOff.add(lightbarTube);
        barTubeGeo.dispose();

        const lightbarDiffuser = makeMesh(
            'monitor_lightbar_diffuser',
            makeRoundedBox(barLen * 0.90, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5),
            matLightbarGlow,
            false
        );
        lightbarDiffuser.position.set(0, topRimY + 0.010 * S, bezelCenterZ + L.bezelD * 0.5 + 0.016 * S);
        screenOff.add(lightbarDiffuser);

        // Magnetic 4K studio webcam pod mounted right of center on top clamp
        const camX = -0.058 * S;
        const camBody = markNamedPart(makeMesh(
            'monitor_webcam_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.030 * S, 0.007 * S, 2, 2.5)),
            matChassis
        ));
        camBody.position.set(camX, topRimY + 0.018 * S, L.panelLocalZ + 0.010 * S);
        screenOff.add(camBody);

        const lensBezelGeo = makeLatheProfile([
            [0, 0],
            [L.rLens, 0],
            [L.rLens, 0.007 * S],
            [L.rLens * 0.78, 0.008 * S],
            [0, 0.008 * S]
        ], 12);
        const camLensBezel = makeMesh('monitor_webcam_lens_ring', lensBezelGeo, matChrome);
        camLensBezel.rotation.x = Math.PI * 0.5;
        camLensBezel.position.set(camX, topRimY + 0.018 * S, L.panelLocalZ + 0.024 * S);
        screenOff.add(camLensBezel);
        lensBezelGeo.dispose();

        const camLensGlass = makeMesh(
            'monitor_webcam_lens_glass',
            new THREE.SphereGeometry(L.rLens * 0.72, 10, 8),
            matGlassLens,
            false
        );
        camLensGlass.scale.set(1, 1, 0.45);
        camLensGlass.position.set(camX, topRimY + 0.018 * S, L.panelLocalZ + 0.030 * S);
        screenOff.add(camLensGlass);

        // Asymmetric left-side quick-access USB-C hub clip
        const hubX = L.screenW * 0.5 + 0.008 * S;
        const sideHub = markNamedPart(makeMesh(
            'monitor_side_usb_hub',
            bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.068 * S, 0.026 * S, 0.005 * S, 2, 2.5)),
            matStand
        ));
        sideHub.position.set(hubX, -L.panelTotalH * 0.24, L.panelLocalZ + 0.002 * S);
        screenOff.add(sideHub);

        makeStrutBetween(
            'monitor_side_hub_clip',
            [L.screenW * 0.5 - 0.012 * S, -L.panelTotalH * 0.24, L.panelLocalZ],
            [hubX, -L.panelTotalH * 0.24, L.panelLocalZ],
            0.007 * S,
            matBezel,
            { parent: screenOff, embed: 0.005 * S }
        );
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('top_stack', screenOff, [0, L.panelTotalH * 0.5 + (hasLightbarAndCam ? 0.024 * S : 0.002 * S), L.panelLocalZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', animGroup, [0, L.footH + L.baseH + 0.005 * S, L.baseD * 0.22], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(baseGroup, { name: 'col_monitor_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(screenOff, { name: 'col_monitor_panel', type: 'box', parentNode: screenOff, layer: 'prop' });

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