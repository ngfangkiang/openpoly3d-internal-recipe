// Asset: ui_calendar_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Web3D calendar icon with 3-layer recessed 3D date grid, spiral binder rings, rear service bay, and orbiting notification core.
export const meta = {
    id: 'ui_calendar_icon',
    name: '3D Calendar UI Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'ui_widget'],
    sceneTags: ['ui', 'icon', 'calendar', 'schedule', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_saas', options: ['coral_saas', 'cobalt_pro', 'emerald_focus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.26, step: 0.02 },
        ringCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral SaaS Calendar', values: { colorway: 'coral_saas', accentColor: '', extrudeDepth: 0.20, ringCount: 3, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desk Mini Widget', values: { colorway: 'emerald_focus', accentColor: '', extrudeDepth: 0.16, ringCount: 2, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Cobalt Planner', values: { colorway: 'cobalt_pro', accentColor: '', extrudeDepth: 0.26, ringCount: 4, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Reminder Alert', values: { colorway: 'cobalt_pro', accentColor: '#00E5FF', extrudeDepth: 0.22, ringCount: 3, hasPedestal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Easel Focus Calendar', values: { colorway: 'emerald_focus', accentColor: '#FF9E2C', extrudeDepth: 0.24, ringCount: 4, hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ui_clock_timer_icon', 'ui_notification_bell_icon', 'ui_checklist_board_icon', 'ui_mail_envelope_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeBeveledExtrude, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_saas', 'cobalt_pro', 'emerald_focus'], 'coral_saas');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.26, 0.20);
    const ringCount = clampInt(options.ringCount, 2, 4, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, ringCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        coral_saas: { body: '#F5F2EC', header: '#DF4857', metal: '#C6CFD8', plinth: '#252A34', tile: '#DCE3EC', glow: '#FF9E2C', glass: '#B5E4FF' },
        cobalt_pro: { body: '#EEF3F9', header: '#2F6FD6', metal: '#D4A24C', plinth: '#222834', tile: '#D4DFEE', glow: '#00E5FF', glass: '#9CE3FF' },
        emerald_focus: { body: '#EFF6F2', header: '#2E9362', metal: '#C2CDD0', plinth: '#242E2C', tile: '#D5E5DC', glow: '#3FB950', glass: '#A8F0D2' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_saas;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const baseLift = hasPedestal ? 0.30 * S : 0.036 * S;
    const bodyW = 0.80 * S;
    const bodyH = 0.78 * S;
    const bodyD = extrudeDepth * S;
    const headerH = 0.22 * S;
    const bodyCenterY = baseLift + bodyH * 0.5;
    const headerCenterY = bodyCenterY + bodyH * 0.5 - headerH * 0.5 + 0.012 * S;

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        baseLift,
        bodyW,
        bodyH,
        bodyD,
        headerH,
        bodyCenterY,
        headerCenterY,
        gridAreaW: bodyW * 0.84,
        gridAreaH: (bodyH - headerH) * 0.86,
        gridCenterY: bodyCenterY - headerH * 0.46,
        recessD: 0.046 * S,
        recessDepth: 0.022 * S,
        rearRecessD: 0.040 * S,
        rearRecessDepth: 0.018 * S,
        ringSpanW: bodyW * 0.62,
        ringTopY: headerCenterY + headerH * 0.5,
        badgeX: bodyW * 0.46,
        badgeY: headerCenterY + headerH * 0.38,
        badgeZ: bodyD * 0.34,
        rCore: 0.072 * S,
        rOrbit: 0.125 * S
    });

    const matBody = makeMat('mat_cal_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
    });
    const matHeader = makeMat('mat_cal_header', 'cloth_accent', {
        color: pal.header, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.70, hdrClearcoatRoughness: 0.16
    });
    const matMetal = makeMat('mat_cal_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_cal_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matTile = makeMat('mat_cal_tile', 'stone_mineral', {
        color: pal.tile, roughness: 0.62, metalness: 0.02
    });
    const matGlass = makeMat('mat_cal_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_cal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_saas;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cal_body) matByName.mat_cal_body.color.set(p.body);
        if (matByName.mat_cal_header) matByName.mat_cal_header.color.set(p.header);
        if (matByName.mat_cal_metal) matByName.mat_cal_metal.color.set(p.metal);
        if (matByName.mat_cal_plinth) matByName.mat_cal_plinth.color.set(p.plinth);
        if (matByName.mat_cal_tile) matByName.mat_cal_tile.color.set(p.tile);
        if (matByName.mat_cal_glass) matByName.mat_cal_glass.color.set(p.glass);
        if (matByName.mat_cal_glow) {
            matByName.mat_cal_glow.color.set(g);
            setDayEmissive(matByName.mat_cal_glow, g, 0.32);
            setNightEmissive(matByName.mat_cal_glow, g, 1.45);
        }
    });

    // Primary support: weighted showcase plinth + plaque OR desk bumper feet + rear easel kickstand
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('cal_showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5 + 0.014 * S, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`cal_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('cal_plaque_bezel', makeRoundedBox(0.36 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_cal_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('DEC 07', 42, h * 0.52, w * 0.56);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(w * 0.66, h * 0.30, w * 0.24, 18);
            ctx2d.fillStyle = '#9AA8B8';
            ctx2d.fillRect(w * 0.66, h * 0.58, w * 0.16, 14);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('cal_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.066 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const stem = makeMesh('cal_support_stem', makeRoundedBox(0.16 * S, 0.18 * S, 0.13 * S, 0.024 * S, 2, 2.5), matMetal);
        stem.position.set(0, L.plinthH + 0.095 * S, 0);
        const collarGeo = makeRoundedBox(0.24 * S, 0.034 * S, 0.19 * S, 0.012 * S, 2, roleProfile.smoothness);
        const collarBot = makeMesh('cal_stem_collar_bot', collarGeo, matBody);
        collarBot.position.set(0, L.plinthH + 0.022 * S, 0);
        const collarTop = makeMesh('cal_stem_collar_top', collarGeo, matBody);
        collarTop.position.set(0, L.baseLift - 0.006 * S, 0);
        animGroup.add(stem, collarBot, collarTop);
        collarGeo.dispose();
    } else {
        const bumperGeo = makeRoundedBox(0.16 * S, 0.044 * S, L.bodyD * 0.82, 0.014 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            const bumper = makeMesh(`cal_desk_foot_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matPlinth);
            bumper.position.set(sx * (L.bodyW * 0.30), 0.022 * S, 0);
            animGroup.add(bumper);
        }
        bumperGeo.dispose();

        const easelHinge = makeMesh('cal_easel_hinge', makeRoundedBox(0.24 * S, 0.055 * S, 0.055 * S, 0.016 * S, 2, 2.5), matMetal);
        easelHinge.position.set(0, L.bodyCenterY - 0.02 * S, -L.bodyD * 0.5 - 0.010 * S);
        const easelLeg = markNamedPart(makeMesh('cal_easel_kickstand', makeRoundedBox(0.20 * S, 0.42 * S, 0.042 * S, 0.014 * S, 2, 2.5), matPlinth));
        easelLeg.position.set(0, L.bodyCenterY - 0.21 * S, -L.bodyD * 0.5 - 0.095 * S);
        easelLeg.rotation.x = 0.38;
        animGroup.add(easelHinge, easelLeg);
    }

    // Primary 3-layer calendar body & color-blocked header cap
    const bodyOuter = markNamedPart(makeMesh('cal_body_housing', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.082 * S, 3, 2.6), matBody));
    bodyOuter.position.set(0, L.bodyCenterY, 0);
    const headerCap = markNamedPart(makeMesh('cal_header_bar', makeRoundedBox(L.bodyW + 0.018 * S, L.headerH, L.bodyD + 0.018 * S, 0.068 * S, 3, 2.6), matHeader));
    headerCap.position.set(0, L.headerCenterY, 0);
    animGroup.add(bodyOuter, headerCap);

    const matHeaderDecal = makeCanvasDecal('mat_cal_header_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DECEMBER', w * 0.5, h * 0.54, w * 0.82);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.04 });
    mountSurfaceDecal('cal_header_label', headerCap, matHeaderDecal, [L.bodyW * 0.72, L.headerH * 0.58], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Front recessed calendar cavity (back plane sits proud of bodyOuter front face to prevent coplanar clipping)
    const frontRecessZ = L.bodyD * 0.5 + 0.008 * S;
    const frontRecess = markNamedPart(makeMesh('cal_grid_cavity', makeRecessedPanel(L.gridAreaW, L.gridAreaH, L.recessD, 0.032 * S, L.recessDepth, 0.008 * S), matPlinth));
    frontRecess.position.set(0, L.gridCenterY, frontRecessZ);
    animGroup.add(frontRecess);

    // 4x3 tactile 3D date tiles inside the front cavity with highlighted active day tile
    const cols = 4;
    const rows = 3;
    const innerGridW = L.gridAreaW - 0.11 * S;
    const innerGridH = L.gridAreaH - 0.10 * S;
    const tileW = (innerGridW / cols) * 0.78;
    const tileH = (innerGridH / rows) * 0.74;
    const tileD = 0.024 * S;
    const recessFloorZ = frontRecessZ + L.recessD * 0.5 - L.recessDepth;
    const tileZ = recessFloorZ + tileD * 0.5 - 0.004 * S;
    const tileGeo = makeRoundedBox(tileW, tileH, tileD, 0.012 * S, 2, 2.5);
    const activeTileGeo = makeRoundedBox(tileW * 1.06, tileH * 1.06, tileD * 1.25, 0.014 * S, 2, 2.6);

    let activeTileMesh = null;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const isActive = r === 1 && c === 2;
            const tx = ((c + 0.5) / cols - 0.5) * innerGridW;
            const ty = L.gridCenterY + (0.5 - (r + 0.5) / rows) * innerGridH;
            const tile = makeMesh(
                isActive ? 'cal_active_day_tile' : `cal_date_tile_${r}_${c}`,
                isActive ? activeTileGeo : tileGeo,
                isActive ? matGlow : matTile
            );
            tile.position.set(tx, ty, isActive ? tileZ + 0.004 * S : tileZ);
            animGroup.add(tile);
            if (isActive) activeTileMesh = markNamedPart(tile);
        }
    }
    tileGeo.dispose();
    activeTileGeo.dispose();

    if (activeTileMesh) {
        const matDayNum = makeCanvasDecal('mat_cal_active_day_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#141923';
            ctx2d.font = 'bold 148px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('07', w * 0.5, h * 0.54, w * 0.84);
        }, { width: 256, height: 256, roughness: 0.25, metalness: 0.04 });
        mountSurfaceDecal('cal_active_day_num', activeTileMesh, matDayNum, [tileW * 0.78, tileH * 0.78], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // Asymmetric curled corner page-flip accent at bottom-right front edge
    const foldPts = [
        [0, 0],
        [0.10 * S, 0],
        [0, 0.10 * S]
    ];
    const pageFold = markNamedPart(makeMesh('cal_page_fold_corner', makeBeveledExtrude(foldPts, 0.022 * S, 0.006 * S, { cornerRadius: 0.012 * S, bevelSegments: 2 }), matMetal));
    pageFold.position.set(L.bodyW * 0.5 - 0.12 * S, L.bodyCenterY - L.bodyH * 0.5 + 0.024 * S, L.bodyD * 0.5 + 0.012 * S);
    pageFold.rotation.set(0, 0, Math.PI * 0.5);
    animGroup.add(pageFold);

    // Top spiral binder rings + recessed metal grommets
    const rRing = 0.022 * S;
    const ringArchH = 0.095 * S;
    const ringHalfZ = L.bodyD * 0.24;
    const grommetGeo = new THREE.CylinderGeometry(0.036 * S, 0.040 * S, 0.024 * S, 12);
    for (let i = 0; i < ringCount; i++) {
        const u = ringCount === 1 ? 0.5 : i / (ringCount - 1);
        const rx = (u - 0.5) * L.ringSpanW;
        const archPts = [
            [rx, L.ringTopY - 0.024 * S, ringHalfZ],
            [rx, L.ringTopY + ringArchH * 0.58, ringHalfZ * 1.15],
            [rx, L.ringTopY + ringArchH, 0],
            [rx, L.ringTopY + ringArchH * 0.58, -ringHalfZ * 1.15],
            [rx, L.ringTopY - 0.024 * S, -ringHalfZ]
        ];
        const ringGeo = makeTaperedTube(archPts, rRing, 14, 10, { profile: 'round', widthHint: [1, 0, 0] });
        const ringMesh = markNamedPart(makeMesh(`cal_binder_ring_${i + 1}`, ringGeo, matMetal));
        animGroup.add(ringMesh);

        for (const sz of [-1, 1]) {
            const grommet = makeMesh(`cal_ring_grommet_${i + 1}_${sz > 0 ? 'f' : 'b'}`, grommetGeo, matPlinth);
            grommet.position.set(rx, L.ringTopY - 0.002 * S, sz * ringHalfZ);
            animGroup.add(grommet);
        }
    }
    grommetGeo.dispose();

    // Rear-3/4 service bay, louver bars, fasteners & side tactile hardware buttons
    const rearVentZ = -(L.bodyD * 0.5 + 0.008 * S);
    const rearBay = markNamedPart(makeMesh('cal_rear_service_bay', makeRecessedPanel(L.bodyW * 0.64, L.bodyH * 0.44, L.rearRecessD, 0.030 * S, L.rearRecessDepth, 0.006 * S), matPlinth));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.bodyCenterY - 0.04 * S, rearVentZ);
    animGroup.add(rearBay);

    const louverGeo = makeRoundedBox(L.bodyW * 0.42, 0.024 * S, 0.020 * S, 0.006 * S, 2, 2.4);
    for (let v = 0; v < 3; v++) {
        const louver = makeMesh(`cal_rear_louver_${v + 1}`, louverGeo, matMetal);
        louver.position.set(0, L.bodyCenterY - 0.11 * S + v * 0.068 * S, rearVentZ - 0.002 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const fastenerGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`cal_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, fastenerGeo, matMetal);
            bolt.position.set(sx * (L.bodyW * 0.39), L.bodyCenterY + sy * (L.bodyH * 0.36) - 0.03 * S, -L.bodyD * 0.5 - 0.004 * S);
            animGroup.add(bolt);
        }
    }
    fastenerGeo.dispose();

    const btnGeo = makeRoundedBox(0.032 * S, 0.095 * S, 0.052 * S, 0.012 * S, 2, 2.5);
    for (let b = 0; b < 2; b++) {
        const btn = makeMesh(`cal_side_button_${b + 1}`, btnGeo, matMetal);
        btn.position.set(L.bodyW * 0.5 + 0.010 * S, L.bodyCenterY - 0.04 * S + b * 0.14 * S, 0);
        animGroup.add(btn);
    }
    btnGeo.dispose();

    // Orbiting notification badge core & metallic halo ring at top-right shoulder
    const badgePin = makeMesh('cal_badge_pin', makeRoundedBox(0.055 * S, 0.036 * S, 0.036 * S, 0.010 * S, 2, 2.5), matMetal);
    badgePin.position.set(L.badgeX - 0.045 * S, L.badgeY - 0.025 * S, L.badgeZ - 0.035 * S);
    animGroup.add(badgePin);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.badgeX, L.badgeY, L.badgeZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh('cal_notify_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))), matGlow, false);
    const coreHalo = makeMesh('cal_notify_glass_orb', new THREE.SphereGeometry(L.rCore * 1.38, 16, 12), matGlass, false);
    corePivot.add(coreGem, coreHalo);

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [L.badgeX, L.badgeY, L.badgeZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.014 * S, 8, 24);
    const orbitMesh = makeMesh('cal_notify_orbit_ring', orbitGeo, matMetal);
    orbitMesh.rotation.set(0.55, 0, -0.35);
    orbitMesh.userData.allowFloat = true;
    ringPivot.add(orbitMesh);
    orbitGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.ringTopY + ringArchH + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_calendar_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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