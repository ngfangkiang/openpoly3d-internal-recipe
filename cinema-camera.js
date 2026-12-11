// Asset: cinema_camera | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Modular Digital Cinema Camera with CNC body, geared cine prime lens, matte box, articulated 7" monitor & V-mount battery.
// Rig: handheld_showcase (focus_ring_pivot, french_flag_pivot, monitor_arm_pivot, core_pivot) | Sockets: label_anchor, cold_shoe_top

export const meta = {
    id: 'cinema_camera',
    name: 'Modular Digital Cinema Camera',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'cinema_camera', 'articulated_monitor', 'matte_box'],
    sceneTags: ['camera', 'cinema', 'film', 'studio', 'product', 'optics', 'showcase', 'commercial_product'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cinema_obsidian', options: ['cinema_obsidian', 'titanium_silver', 'studio_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lensLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.24, max: 0.50, step: 0.02 },
        hasMatteBox: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cinema Rig Hero',
            values: { colorway: 'cinema_obsidian', accentColor: '', lensLength: 0.36, hasMatteBox: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Run & Gun Prime',
            values: { colorway: 'titanium_silver', accentColor: '', lensLength: 0.24, hasMatteBox: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Anamorphic Studio Rig',
            values: { colorway: 'cinema_obsidian', accentColor: '#FF9E2C', lensLength: 0.50, hasMatteBox: true, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shoot Tally',
            values: { colorway: 'studio_cobalt', accentColor: '#FF3B6B', lensLength: 0.38, hasMatteBox: true, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tabletop Bare Cine Body',
            values: { colorway: 'titanium_silver', accentColor: '#00E5FF', lensLength: 0.32, hasMatteBox: false, hasPedestal: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['studio_key_light', 'boom_condenser_mic', 'cinema_director_monitor', 'heavy_fluid_head_tripod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCogPoints, makeTaperedTube, makeLoftSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cinema_obsidian', 'titanium_silver', 'studio_cobalt'], 'cinema_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lensLength = clamp(options.lensLength, 0.24, 0.50, 0.36);
    const hasMatteBox = options.hasMatteBox !== undefined ? Boolean(options.hasMatteBox) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, lensLength, hasMatteBox, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        cinema_obsidian: { body: '#2C313A', metal: '#B8C4D0', rubber: '#1F232A', accent: '#C93B4B', tally: '#FF3B6B', uiGlow: '#00E5FF' },
        titanium_silver: { body: '#9BA6B2', metal: '#DCE4EC', rubber: '#262B33', accent: '#D4A24C', tally: '#FF3B6B', uiGlow: '#FF9E2C' },
        studio_cobalt: { body: '#273A54', metal: '#B8C4D0', rubber: '#1C222B', accent: '#2F6FD6', tally: '#FF3B6B', uiGlow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cinema_obsidian;
    const accentHex = resolveHex(accentColor, pal.accent);
    const tallyHex = resolveHex(accentColor, pal.tally);
    const uiGlowHex = resolveHex(accentColor, pal.uiGlow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const plinthH = 0.14 * S;
    const stemH = 0.13 * S;
    const baseY = hasPedestal ? (plinthH + 0.024 * S + stemH) : 0.04 * S;
    const basePlateH = 0.056 * S;
    const bodyW = 0.34 * S;
    const bodyH = 0.35 * S;
    const bodyD = 0.42 * S;
    const bodyCenterY = baseY + basePlateH + bodyH * 0.5 - 0.008 * S;
    const bodyFrontZ = bodyD * 0.5;
    const bodyRearZ = -bodyD * 0.5;
    const lensLen = lensLength * S;
    const rLens = 0.098 * S;
    const rFlange = 0.118 * S;
    const lensAxisY = bodyCenterY + 0.012 * S;
    const rodY = baseY + basePlateH * 0.48;
    const rodOffsetX = 0.088 * S;
    const rRod = 0.013 * S;
    const rodRearZ = bodyRearZ - 0.04 * S;
    const rodFrontZ = bodyFrontZ + lensLen + (hasMatteBox ? 0.14 * S : 0.03 * S);

    const L = strictLayout({
        S, plinthW: 0.78 * S, plinthH, plinthD: 0.68 * S, stemH,
        baseY, basePlateW: 0.31 * S, basePlateH, basePlateD: 0.44 * S,
        bodyW, bodyH, bodyD, bodyCenterY, bodyFrontZ, bodyRearZ,
        lensLen, rLens, rFlange, lensAxisY,
        rodY, rodOffsetX, rRod, rodRearZ, rodFrontZ,
        battW: 0.24 * S, battH: 0.27 * S, battD: 0.125 * S,
        matteDepth: 0.15 * S, matteFrontW: 0.34 * S, matteFrontH: 0.23 * S
    });

    const matBody = makeMat('mat_cam_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkMetal = makeMat('mat_cam_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86
    });
    const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_cam_grip', 'secondary_trim', {
        color: '#2A2F37', roughness: 0.72, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_cam_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
        color: '#7EC8F2', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matTally = makeMat('mat_cam_tally', 'emissive_core', {
        color: tallyHex, roughness: 0.12, metalness: 0.08,
        emissive: tallyHex, emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: tallyHex, dayEmissiveIntensity: 0.40,
        nightEmissive: tallyHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matStatusLed = makeMat('mat_cam_status_led', 'emissive_core', {
        color: uiGlowHex, roughness: 0.12, metalness: 0.08,
        emissive: uiGlowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: uiGlowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: uiGlowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cinema_obsidian;
        const aHex = rHex(applied.accentColor, p.accent);
        const tHex = rHex(applied.accentColor, p.tally);
        const uHex = rHex(applied.accentColor, p.uiGlow);
        if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
        if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
        if (matByName.mat_cam_rubber) matByName.mat_cam_rubber.color.set(p.rubber);
        if (matByName.mat_cam_accent) matByName.mat_cam_accent.color.set(aHex);
        if (matByName.mat_cam_tally) {
            matByName.mat_cam_tally.color.set(tHex);
            setDayEmissive(matByName.mat_cam_tally, tHex, 0.40);
            setNightEmissive(matByName.mat_cam_tally, tHex, 1.65);
        }
        if (matByName.mat_cam_status_led) {
            matByName.mat_cam_status_led.color.set(uHex);
            setDayEmissive(matByName.mat_cam_status_led, uHex, 0.30);
            setNightEmissive(matByName.mat_cam_status_led, uHex, 1.45);
        }
    });

    // ---- 1. Optional Showcase Pedestal & Spec Plaque ----
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'camera_showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matRubber
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.10 * S, 0.026 * S, 0.10 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * L.plinthW * 0.40, 0.013 * S, sz * L.plinthD * 0.38);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const collarGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.23 * S, 0.014 * S], [0.20 * S, 0.030 * S], [0, 0.030 * S]
        ], 24);
        const turntableCollar = makeMesh('plinth_turntable_collar', collarGeo, matDarkMetal);
        turntableCollar.position.set(0, L.plinthH - 0.004 * S, 0);
        animGroup.add(turntableCollar);

        const stem = makeMesh(
            'plinth_riser_stem',
            makeRoundedBox(0.16 * S, L.stemH + 0.02 * S, 0.18 * S, 0.020 * S, 2, roleProfile.smoothness),
            matDarkMetal
        );
        stem.position.set(0, L.plinthH + 0.018 * S + L.stemH * 0.5, 0);
        animGroup.add(stem);

        const plaqueHousing = markNamedPart(makeMesh(
            'camera_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.55),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_cam_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10141C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = uiGlowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('CINE-X8 RAW 6K', 28, 66, w - 56);
            ctx2d.fillStyle = uiGlowHex;
            ctx2d.font = 'bold 22px monospace';
            ctx2d.fillText('PL MOUNT · 16-STOP · 120 FPS', 28, 118, w - 56);
        }, {
            width: 512, height: 152, transparent: false,
            dayEmissive: uiGlowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: uiGlowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
        });
        mountSurfaceDecal('camera_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // ---- 2. Dovetail Baseplate & Dual 15mm Rail System ----
    const baseplate = markNamedPart(makeMesh(
        'camera_dovetail_baseplate',
        makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateD, 0.014 * S, 2, 2.5),
        matDarkMetal
    ));
    baseplate.position.set(0, L.baseY + L.basePlateH * 0.5, 0);
    animGroup.add(baseplate);

    for (const sx of [-1, 1]) {
        const rodMesh = makeStrutBetween(
            `camera_rail_15mm_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.rodOffsetX, L.rodY, L.rodRearZ],
            [sx * L.rodOffsetX, L.rodY, L.rodFrontZ],
            L.rRod, matMetal, { embed: 0.004 * S, radialSeg: 12, parent: animGroup }
        );
        rodMesh.castShadow = true;

        const lockKnob = makeMesh(
            `baseplate_lock_lever_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.032 * S, 0.024 * S, 0.068 * S, 0.008 * S, 2, 2.4),
            matAccent
        );
        lockKnob.position.set(sx * (L.basePlateW * 0.5 + 0.012 * S), L.baseY + L.basePlateH * 0.52, -0.04 * S);
        animGroup.add(lockKnob);
    }

    const frontRodClamp = makeMesh(
        'camera_rod_clamp_front',
        makeRoundedBox(L.rodOffsetX * 2 + 0.064 * S, 0.046 * S, 0.044 * S, 0.010 * S, 2, 2.4),
        matDarkMetal
    );
    frontRodClamp.position.set(0, L.rodY, L.bodyFrontZ + 0.02 * S);
    animGroup.add(frontRodClamp);

    // ---- 3. Main CNC Cinema Camera Body ----
    const bodyMesh = markNamedPart(makeMesh(
        'camera_main_body',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.036 * S, 3, roleProfile.smoothness),
        matBody
    ));
    bodyMesh.position.set(0, L.bodyCenterY, 0);
    animGroup.add(bodyMesh);

    const topPlate = markNamedPart(makeMesh(
        'camera_top_cheeseplate',
        makeRoundedBox(L.bodyW * 0.86, 0.032 * S, L.bodyD * 0.88, 0.010 * S, 2, 2.5),
        matDarkMetal
    ));
    topPlate.position.set(0, L.bodyCenterY + L.bodyH * 0.5 + 0.010 * S, 0);
    animGroup.add(topPlate);

    const frontTallyBeacon = makeMesh(
        'camera_front_tally_led',
        makeRoundedBox(0.072 * S, 0.022 * S, 0.026 * S, 0.006 * S, 2, 2.4),
        matTally, false
    );
    frontTallyBeacon.position.set(0, L.bodyCenterY + L.bodyH * 0.5 + 0.022 * S, L.bodyD * 0.44);
    animGroup.add(frontTallyBeacon);

    // Left Operator Side (+X): Recessed Control Bay, Status Screen, Mode Dial & REC Button
    const opBay = makeMesh(
        'camera_operator_bay',
        makeRecessedPanel(0.032 * S, L.bodyH * 0.64, L.bodyD * 0.68, 0.020 * S, 0.016 * S, 0.006 * S, { upAxis: '+x' }),
        matDarkMetal
    );
    opBay.position.set(L.bodyW * 0.5 + 0.002 * S, L.bodyCenterY, 0);
    animGroup.add(opBay);

    const sideScreenBezel = makeMesh(
        'camera_side_status_bezel',
        makeRoundedBox(0.018 * S, 0.115 * S, 0.165 * S, 0.006 * S, 2, 2.4),
        matRubber
    );
    sideScreenBezel.position.set(L.bodyW * 0.5 + 0.008 * S, L.bodyCenterY + 0.036 * S, 0.035 * S);
    animGroup.add(sideScreenBezel);

    const matSideLcd = makeCanvasDecal('mat_cam_side_lcd', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A3B4C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = uiGlowHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('24.00', 26, 76, 210);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('180.0°  ISO 800', 26, 134, w - 52);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('WB 5600K  ND 0.6', 26, 190, w - 52);
        ctx2d.fillStyle = tallyHex;
        ctx2d.fillRect(w - 110, 28, 76, 36);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('REC', w - 98, 55, 60);
    }, {
        width: 512, height: 320, transparent: false,
        dayEmissive: uiGlowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: uiGlowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('camera_side_status_lcd', sideScreenBezel, matSideLcd, [0.140 * S, 0.092 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const dialGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.022 * S], [0.022 * S, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const modeDial = makeMesh('camera_mode_dial', dialGeo, matGrip);
    modeDial.rotation.z = -Math.PI * 0.5;
    modeDial.position.set(L.bodyW * 0.5 + 0.004 * S, L.bodyCenterY - 0.055 * S, -0.068 * S);
    animGroup.add(modeDial);

    const recBtnGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.017 * S, 0.016 * S], [0.013 * S, 0.020 * S], [0, 0.020 * S]
    ], 14);
    const recBtn = makeMesh('camera_rec_button', recBtnGeo, matAccent);
    recBtn.rotation.z = -Math.PI * 0.5;
    recBtn.position.set(L.bodyW * 0.5 + 0.004 * S, L.bodyCenterY - 0.055 * S, 0.072 * S);
    animGroup.add(recBtn);

    const smallBtnGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.026 * S, 0.005 * S, 2, 2.3);
    for (let bi = 0; bi < 3; bi++) {
        const btn = makeMesh(`camera_func_btn_${bi + 1}`, smallBtnGeo, matMetal);
        btn.position.set(L.bodyW * 0.5 + 0.008 * S, L.bodyCenterY - 0.055 * S, (-0.018 + bi * 0.032) * S);
        animGroup.add(btn);
    }
    smallBtnGeo.dispose();

    // Right Cooling & I/O Side (-X): Heat-Sink Intake Bay + Fins + SDI Ports
    const coolBay = makeMesh(
        'camera_cooling_bay',
        makeRecessedPanel(0.034 * S, L.bodyH * 0.56, L.bodyD * 0.58, 0.020 * S, 0.018 * S, 0.006 * S, { upAxis: '-x' }),
        matDarkMetal
    );
    coolBay.position.set(-L.bodyW * 0.5 - 0.002 * S, L.bodyCenterY + 0.016 * S, 0.01 * S);
    animGroup.add(coolBay);

    const finGeo = makeRoundedBox(0.016 * S, 0.012 * S, L.bodyD * 0.44, 0.003 * S, 2, 2.2);
    for (let fi = 0; fi < 4; fi++) {
        const fin = makeMesh(`camera_cooling_fin_${fi + 1}`, finGeo, matRubber);
        fin.position.set(-L.bodyW * 0.5 - 0.004 * S, L.bodyCenterY - 0.038 * S + fi * 0.036 * S, 0.01 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const sdiGeo = makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.013 * S, 0.022 * S], [0.009 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    for (let si = 0; si < 3; si++) {
        const port = makeMesh(`camera_sdi_port_${si + 1}`, sdiGeo, matMetal);
        port.rotation.z = Math.PI * 0.5;
        port.position.set(-L.bodyW * 0.5 - 0.002 * S, L.bodyCenterY - 0.115 * S, (-0.08 + si * 0.055) * S);
        animGroup.add(port);
    }

    // Rear (-Z): V-Mount Plate, Lithium Cinema Battery Pack, Charge LEDs & Rear Tally
    const vMountPlate = makeMesh(
        'camera_vmount_plate',
        makeRoundedBox(L.battW + 0.026 * S, L.battH + 0.020 * S, 0.030 * S, 0.009 * S, 2, 2.4),
        matDarkMetal
    );
    vMountPlate.position.set(0, L.bodyCenterY - 0.012 * S, L.bodyRearZ - 0.008 * S);
    animGroup.add(vMountPlate);

    const battPack = markNamedPart(makeMesh(
        'camera_vmount_battery',
        makeRoundedBox(L.battW, L.battH, L.battD, 0.022 * S, 3, roleProfile.smoothness),
        matRubber
    ));
    battPack.position.set(0, L.bodyCenterY - 0.012 * S, L.bodyRearZ - 0.014 * S - L.battD * 0.5);
    animGroup.add(battPack);

    const matBattDecal = makeCanvasDecal('mat_cam_battery_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3D4754';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('V-LOCK 190Wh', 30, 88, w - 60);
        ctx2d.fillStyle = '#8FA0B2';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('14.8V · 13.2Ah LI-ION', 30, 146, w - 60);
        for (let b = 0; b < 5; b++) {
            ctx2d.fillStyle = b < 4 ? '#3FB950' : '#2C3540';
            ctx2d.fillRect(36 + b * 68, 210, 52, 28);
        }
    }, {
        width: 400, height: 280, transparent: false,
        dayEmissive: '#3FB950', dayEmissiveIntensity: 0.22,
        nightEmissive: '#3FB950', nightEmissiveIntensity: 1.05
    });
    mountSurfaceDecal('camera_battery_label', battPack, matBattDecal, [L.battW * 0.78, L.battH * 0.58], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearTally = makeMesh(
        'camera_rear_tally_led',
        makeRoundedBox(0.095 * S, 0.020 * S, 0.022 * S, 0.006 * S, 2, 2.3),
        matTally, false
    );
    rearTally.position.set(0, L.bodyCenterY + L.bodyH * 0.5 + 0.018 * S, L.bodyRearZ + 0.028 * S);
    animGroup.add(rearTally);

    // ---- 4. PL Mount & Geared Cine Prime Lens (+Z) ----
    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange, 0], [L.rFlange, 0.028 * S], [L.rFlange * 0.90, 0.044 * S], [0, 0.044 * S]
    ], 28);
    const plFlange = markNamedPart(makeMesh('camera_pl_mount_flange', flangeGeo, matMetal));
    plFlange.rotation.x = Math.PI * 0.5;
    plFlange.position.set(0, L.lensAxisY, L.bodyFrontZ - 0.008 * S);
    animGroup.add(plFlange);

    for (const sx of [-1, 1]) {
        const tab = makeMesh(
            `pl_lock_tab_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.036 * S, 0.020 * S, 0.024 * S, 0.006 * S, 2, 2.4),
            matMetal
        );
        tab.position.set(sx * (L.rFlange + 0.012 * S), L.lensAxisY, L.bodyFrontZ + 0.014 * S);
        animGroup.add(tab);
    }

    const lensStartZ = L.bodyFrontZ + 0.028 * S;
    const lensBarrelGeo = makeLatheProfile([
        [0, 0],
        [L.rLens * 0.90, 0],
        [L.rLens * 0.94, L.lensLen * 0.14],
        [L.rLens * 0.98, L.lensLen * 0.22],
        [L.rLens * 0.98, L.lensLen * 0.72],
        [L.rLens * 1.05, L.lensLen * 0.80],
        [L.rLens * 1.08, L.lensLen * 0.96],
        [L.rLens * 0.92, L.lensLen],
        [0, L.lensLen]
    ], 32);
    const lensBarrel = markNamedPart(makeMesh('camera_cine_lens_barrel', lensBarrelGeo, matDarkMetal));
    lensBarrel.rotation.x = Math.PI * 0.5;
    lensBarrel.position.set(0, L.lensAxisY, lensStartZ);
    animGroup.add(lensBarrel);

    const accentRingGeo = makeLatheProfile([
        [0, 0], [L.rLens * 1.07, 0], [L.rLens * 1.09, 0.010 * S], [L.rLens * 1.07, 0.020 * S], [0, 0.020 * S]
    ], 28);
    const lensAccentRing = makeMesh('camera_lens_accent_ring', accentRingGeo, matAccent);
    lensAccentRing.rotation.x = Math.PI * 0.5;
    lensAccentRing.position.set(0, L.lensAxisY, lensStartZ + L.lensLen * 0.82);
    animGroup.add(lensAccentRing);

    // Articulated Geared Focus Ring (rotary Z pivot)
    const focusRingPivot = markNamedPart(mountPivotAtLocal('focus_ring_pivot', animGroup, [0, L.lensAxisY, lensStartZ + L.lensLen * 0.48], {
        role: 'focus_ring', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-150, 150] },
        idleMotion: { spinRpm: 4, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const focusGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(28, L.rLens * 1.12, L.rLens * 1.02, 0.48),
        0.044 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }
    ));
    const focusGear = makeMesh('camera_focus_gear_ring', focusGearGeo, matGrip);
    focusRingPivot.add(focusGear);

    // Secondary Iris Gear Ring
    const irisGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(24, L.rLens * 1.07, L.rLens * 0.99, 0.46),
        0.028 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }
    ));
    const irisGear = makeMesh('camera_iris_gear_ring', irisGearGeo, matMetal);
    irisGear.position.set(0, L.lensAxisY, lensStartZ + L.lensLen * 0.24);
    animGroup.add(irisGear);

    // Deep Optical Aperture Core & Multi-Coated Convex Front Glass Element
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lensAxisY, lensStartZ + L.lensLen - 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const irisCoreGeo = makeLatheProfile([
        [0, 0], [L.rLens * 0.72, 0], [L.rLens * 0.78, 0.010 * S], [0, 0.010 * S]
    ], 20);
    const irisCoreMesh = makeMesh('camera_lens_aperture_core', irisCoreGeo, matStatusLed, false);
    irisCoreMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(irisCoreMesh);

    const glassGeo = makeLatheProfile([
        [0, 0], [L.rLens * 0.88, 0], [L.rLens * 0.85, 0.014 * S],
        [L.rLens * 0.62, 0.028 * S], [L.rLens * 0.30, 0.036 * S], [0, 0.038 * S]
    ], 28);
    const lensGlass = markNamedPart(makeMesh('camera_lens_front_glass', glassGeo, matGlass, false));
    lensGlass.rotation.x = Math.PI * 0.5;
    lensGlass.position.set(0, L.lensAxisY, lensStartZ + L.lensLen - 0.004 * S);
    animGroup.add(lensGlass);

    // ---- 5. Optional Matte Box, Articulated French Flag & Follow Focus ----
    if (hasMatteBox) {
        const mbStartZ = lensStartZ + L.lensLen - 0.022 * S;
        const mbEndZ = mbStartZ + L.matteDepth;

        const rectProfile = (hw, hh, c) => [
            [-hw + c, -hh], [hw - c, -hh], [hw, -hh + c], [hw, hh - c],
            [hw - c, hh], [-hw + c, hh], [-hw, hh - c], [-hw, -hh + c]
        ];
        const matteHoodGeo = makeLoftSurface(
            [[0, L.lensAxisY, mbStartZ], [0, L.lensAxisY, mbStartZ + L.matteDepth * 0.45], [0, L.lensAxisY, mbEndZ]],
            [
                { t: 0.0, profile: rectProfile(L.rLens * 1.14, L.rLens * 1.12, 0.024 * S) },
                { t: 0.45, profile: rectProfile(L.matteFrontW * 0.44, L.matteFrontH * 0.46, 0.022 * S) },
                { t: 1.0, profile: rectProfile(L.matteFrontW * 0.50, L.matteFrontH * 0.50, 0.020 * S) }
            ],
            { tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
        );
        const matteHood = markNamedPart(makeMesh('camera_matte_box_hood', matteHoodGeo, matRubber));
        animGroup.add(matteHood);

        // Front Recessed Anti-Glare Baffle Frame
        const matteFrame = makeMesh(
            'camera_matte_box_baffle',
            makeRecessedPanel(L.matteFrontW * 0.94, L.matteFrontH * 0.92, 0.036 * S, 0.026 * S, 0.026 * S, 0.005 * S),
            matDarkMetal
        );
        matteFrame.position.set(0, L.lensAxisY, mbEndZ - 0.010 * S);
        animGroup.add(matteFrame);

        // Matte Box -> 15mm Rod Support Bridge (Anti-Detachment)
        const mbBridge = makeMesh(
            'camera_matte_rod_bridge',
            makeRoundedBox(L.rodOffsetX * 2 + 0.056 * S, L.lensAxisY - L.rLens * 1.05 - L.rodY + 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.4),
            matDarkMetal
        );
        mbBridge.position.set(0, (L.rodY + (L.lensAxisY - L.rLens * 1.05)) * 0.5, mbStartZ + 0.032 * S);
        animGroup.add(mbBridge);

        // Articulated Top French Flag (Zeroed Rest Pose + OffsetGroup)
        const frenchFlagPivot = markNamedPart(mountPivotAtLocal('french_flag_pivot', animGroup, [0, L.lensAxisY + L.matteFrontH * 0.50, mbEndZ - 0.004 * S], {
            role: 'sunshade_flap', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 75] }
        }));
        const frenchFlagOffset = makeOffsetGroup(frenchFlagPivot, 'french_flag_offset', { rot: [-0.30, 0, 0] });
        const flagPlate = makeMesh(
            'camera_french_flag_blade',
            makeRoundedBox(L.matteFrontW * 1.04, 0.014 * S, 0.14 * S, 0.005 * S, 2, 2.4),
            matRubber
        );
        flagPlate.position.set(0, 0, 0.068 * S);
        frenchFlagOffset.add(flagPlate);

        for (const sx of [-1, 1]) {
            const flagKnob = makeMesh(
                `french_flag_knob_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4),
                matAccent
            );
            flagKnob.position.set(sx * (L.matteFrontW * 0.44), 0.006 * S, 0.004 * S);
            frenchFlagOffset.add(flagKnob);

            const sideWing = makeMesh(
                `matte_side_flag_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.012 * S, L.matteFrontH * 0.86, 0.095 * S, 0.004 * S, 2, 2.3),
                matRubber
            );
            sideWing.position.set(sx * (L.matteFrontW * 0.50 + 0.018 * S), L.lensAxisY, mbEndZ + 0.032 * S);
            sideWing.rotation.y = sx * 0.36;
            animGroup.add(sideWing);
        }

        // Manual Follow Focus Unit on +X 15mm Rail
        const ffZ = lensStartZ + L.lensLen * 0.48;
        const ffClamp = makeMesh(
            'camera_follow_focus_clamp',
            makeRoundedBox(0.068 * S, 0.056 * S, 0.056 * S, 0.010 * S, 2, 2.4),
            matDarkMetal
        );
        ffClamp.position.set(L.rodOffsetX + 0.016 * S, L.rodY + 0.014 * S, ffZ);
        animGroup.add(ffClamp);

        const ffWheelGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.062 * S, 0.020 * S], [0.048 * S, 0.042 * S], [0.030 * S, 0.048 * S], [0, 0.048 * S]
        ], 22);
        const ffWheel = markNamedPart(makeMesh('camera_follow_focus_wheel', ffWheelGeo, matMetal));
        ffWheel.rotation.z = -Math.PI * 0.5;
        ffWheel.position.set(L.rodOffsetX + 0.044 * S, L.rodY + 0.026 * S, ffZ);
        animGroup.add(ffWheel);

        makeStrutBetween(
            'camera_follow_focus_drive',
            [L.rodOffsetX + 0.016 * S, L.rodY + 0.032 * S, ffZ],
            [L.rLens * 0.96, L.lensAxisY - L.rLens * 0.52, ffZ],
            0.014 * S, matDarkMetal, { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
        );
    }

    // ---- 6. Ergonomic Top Carry Handle ----
    const topPlateY = L.bodyCenterY + L.bodyH * 0.5 + 0.020 * S;
    const handleTopY = topPlateY + 0.135 * S;
    const handlePts = [
        [0, topPlateY - 0.010 * S, 0.13 * S],
        [0, handleTopY, 0.11 * S],
        [0, handleTopY + 0.008 * S, -0.02 * S],
        [0, handleTopY, -0.15 * S],
        [0, topPlateY - 0.010 * S, -0.14 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.024 * S, 0.026 * S, 0.028 * S, 0.026 * S, 0.024 * S], 22, 12, {
        profile: 'rect', aspect: 1.35, widthHint: [1, 0, 0], capEnds: true
    });
    const topHandle = markNamedPart(makeMesh('camera_top_handle', handleGeo, matDarkMetal));
    animGroup.add(topHandle);

    const gripSleeve = makeMesh(
        'camera_handle_rubber_grip',
        makeRoundedBox(0.068 * S, 0.056 * S, 0.19 * S, 0.016 * S, 2, 2.5),
        matGrip
    );
    gripSleeve.position.set(0, handleTopY + 0.004 * S, -0.02 * S);
    animGroup.add(gripSleeve);

    // ---- 7. Articulated Flip-Out 7" Cinema Monitor (+X Front-Top) ----
    const monitorArmPivot = markNamedPart(mountPivotAtLocal('monitor_arm_pivot', animGroup, [L.bodyW * 0.36, topPlateY + 0.016 * S, 0.13 * S], {
        role: 'monitor_arm', order: 'YXZ', axes: ['y', 'x'],
        limitsDeg: { y: [-60, 120], x: [-45, 45] }
    }));
    const monitorOffset = makeOffsetGroup(monitorArmPivot, 'monitor_arm_offset', { rot: [0.10, -0.32, 0] });

    const armStem = makeStrutBetween(
        'monitor_magic_arm',
        [0, -0.012 * S, 0],
        [0.095 * S, 0.072 * S, 0.020 * S],
        0.014 * S, matMetal, { embed: 0.008 * S, radialSeg: 10, parent: monitorOffset }
    );
    armStem.castShadow = true;

    const monW = 0.25 * S;
    const monH = 0.16 * S;
    const monD = 0.036 * S;
    const monGroup = makeGroup('camera_monitor_head');
    monGroup.position.set(0.115 * S, 0.105 * S, 0.024 * S);
    monitorOffset.add(monGroup);

    const monHousing = markNamedPart(makeMesh(
        'camera_monitor_housing',
        makeRoundedBox(monW, monH, monD, 0.012 * S, 2, 2.5),
        matDarkMetal
    ));
    monGroup.add(monHousing);

    const monSunHood = makeMesh(
        'camera_monitor_sunhood',
        makeRecessedPanel(monW * 0.96, monH * 0.94, 0.028 * S, 0.016 * S, 0.020 * S, 0.004 * S),
        matRubber
    );
    monSunHood.position.set(0, 0, -monD * 0.5 - 0.004 * S);
    monSunHood.rotation.y = Math.PI;
    monGroup.add(monSunHood);

    const matMonitorScreen = makeCanvasDecal('mat_cam_monitor_decal', (ctx2d, w, h) => {
        const grad = ctx2d.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#1B2D42');
        grad.addColorStop(0.55, '#2E435A');
        grad.addColorStop(1, '#121820');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        // Rule-of-thirds cinema frame lines
        ctx2d.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(28, 36, w - 56, h - 72);
        ctx2d.beginPath();
        ctx2d.moveTo(w / 3, 36); ctx2d.lineTo(w / 3, h - 36);
        ctx2d.moveTo((2 * w) / 3, 36); ctx2d.lineTo((2 * w) / 3, h - 36);
        ctx2d.moveTo(28, h / 2); ctx2d.lineTo(w - 28, h / 2);
        ctx2d.stroke();

        // Top HUD bar
        ctx2d.fillStyle = 'rgba(10,14,20,0.75)';
        ctx2d.fillRect(0, 0, w, 34);
        ctx2d.fillStyle = tallyHex;
        ctx2d.beginPath();
        ctx2d.arc(24, 17, 7, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('REC  24.00FPS  6K RAW', 40, 24, 280);
        ctx2d.fillStyle = uiGlowHex;
        ctx2d.fillText('TC 01:14:22:08', 330, 24, 170);

        // Bottom HUD bar
        ctx2d.fillStyle = 'rgba(10,14,20,0.75)';
        ctx2d.fillRect(0, h - 34, w, 34);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 19px monospace';
        ctx2d.fillText('T2.0   180°   ISO 800   5600K', 20, h - 10, 360);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(410, h - 24, 78, 14);
    }, {
        width: 512, height: 320, transparent: false,
        dayEmissive: uiGlowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: uiGlowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('camera_monitor_screen', monHousing, matMonitorScreen, [monW * 0.86, monH * 0.80], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: monGroup
    });

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, handleTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('cold_shoe_top', animGroup, [0, handleTopY + 0.036 * S, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('lens_muzzle', animGroup, [0, L.lensAxisY, lensStartZ + L.lensLen + (hasMatteBox ? L.matteDepth : 0.03 * S)], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(animGroup, { name: 'col_cinema_camera_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(monGroup, { name: 'col_cinema_monitor', type: 'box', parentNode: monitorOffset, layer: 'prop' });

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