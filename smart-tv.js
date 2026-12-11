// Asset: smart_tv | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'smart_tv',
    name: 'Smart TV',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'smart_display', 'swivel_stand'],
    sceneTags: ['smart_tv', 'television', 'oled', 'display', 'electronics', 'living_room', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_silver', options: ['obsidian_silver', 'champagne_gold', 'arctic_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        screenWidth: { type: 'number', group: 'proportion', default: 1.32, min: 1.05, max: 1.55, step: 0.10 },
        standStyle: { type: 'select', group: 'structure', default: 'center_pedestal', options: ['center_pedestal', 'dual_feet'] },
        hasSoundbar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian OLED Cinema', values: { colorway: 'obsidian_silver', accentColor: '', screenWidth: 1.32, standStyle: 'center_pedestal', hasSoundbar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Arctic Display', values: { colorway: 'arctic_white', accentColor: '', screenWidth: 1.05, standStyle: 'dual_feet', hasSoundbar: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Champagne Cinema', values: { colorway: 'champagne_gold', accentColor: '', screenWidth: 1.55, standStyle: 'center_pedestal', hasSoundbar: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Ambient Night Cinema', values: { colorway: 'obsidian_silver', accentColor: '#00E5FF', screenWidth: 1.35, standStyle: 'center_pedestal', hasSoundbar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dual-Foot Studio Edition', values: { colorway: 'champagne_gold', accentColor: '#FF9E2C', screenWidth: 1.42, standStyle: 'dual_feet', hasSoundbar: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['smart_soundbar', 'streaming_media_box', 'universal_smart_remote', 'minimal_media_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_silver', 'champagne_gold', 'arctic_white'], 'obsidian_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const screenWidth = clamp(options.screenWidth, 1.05, 1.55, 1.32);
    const standStyle = pick(options.standStyle, ['center_pedestal', 'dual_feet'], 'center_pedestal');
    const hasSoundbar = options.hasSoundbar !== undefined ? Boolean(options.hasSoundbar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, screenWidth, standStyle, hasSoundbar, nightMode, scale: S });

    const PALETTES = {
        obsidian_silver: { body: '#242933', trim: '#B8C4D0', rear: '#1C2028', fabric: '#303642', rubber: '#181B22', glow: '#00E5FF' },
        champagne_gold: { body: '#2C2826', trim: '#D4A24C', rear: '#23201E', fabric: '#3E3834', rubber: '#1A1817', glow: '#FF9E2C' },
        arctic_white: { body: '#E6ECF2', trim: '#A8B6C4', rear: '#CBD4DE', fabric: '#525B68', rubber: '#282E36', glow: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const screenW = screenWidth * S;
    const screenH = screenW * (9 / 16);
    const bezelT = 0.018 * S;
    const chinH = 0.034 * S;
    const panelW = screenW + bezelT * 2;
    const panelH = screenH + bezelT + chinH;
    const panelD = 0.032 * S;
    const rearBoxW = panelW * 0.78;
    const rearBoxH = panelH * 0.54;
    const rearBoxD = 0.048 * S;
    const standH = 0.145 * S;
    const panelBotY = standH;
    const panelCenterY = panelBotY + panelH * 0.5;
    const swivelY = panelBotY + rearBoxH * 0.34;
    const swivelZ = -0.022 * S;

    const L = strictLayout({
        S,
        screenW, screenH, bezelT, chinH,
        panelW, panelH, panelD,
        rearBoxW, rearBoxH, rearBoxD,
        standH, panelBotY, panelCenterY, swivelY, swivelZ,
        baseW: panelW * 0.40, baseH: 0.024 * S, baseD: 0.24 * S, baseZ: -0.02 * S,
        footPadH: 0.008 * S,
        sbW: panelW * 0.66, sbH: 0.068 * S, sbD: 0.082 * S, sbZ: 0.165 * S
    });

    const matBody = makeMat('mat_tv_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.45
    });
    const matTrim = makeMat('mat_tv_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRear = makeMat('mat_tv_rear', 'secondary_trim', {
        color: pal.rear, roughness: 0.64, metalness: 0.08, microKind: 'panel_lines'
    });
    const matFabric = makeMat('mat_tv_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_tv_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_tv_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.18, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_tv_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreenUI = makeCanvasDecal('mat_tv_screen_ui', (ctx2d, w, h) => {
        const bgGrad = ctx2d.createLinearGradient(0, 0, w, h);
        bgGrad.addColorStop(0, '#0B1220');
        bgGrad.addColorStop(0.55, '#13213A');
        bgGrad.addColorStop(1, '#09101A');
        ctx2d.fillStyle = bgGrad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.fillStyle = 'rgba(255,255,255,0.08)';
        ctx2d.fillRect(24, 18, w - 48, 30);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(34, 27, 12, 12);
        ctx2d.fillStyle = '#EAF2FF';
        ctx2d.font = 'bold 14px sans-serif';
        ctx2d.fillText('SMART OS 4K', 56, 38, 180);
        ctx2d.fillStyle = '#9FB4D0';
        ctx2d.font = '13px sans-serif';
        ctx2d.fillText('HOME   APPS   CINEMA   LIVE', 210, 38, 210);
        ctx2d.fillText('20:45', w - 76, 38, 52);

        const heroGrad = ctx2d.createLinearGradient(28, 62, w - 28, 168);
        heroGrad.addColorStop(0, '#1C4E80');
        heroGrad.addColorStop(0.65, '#173252');
        heroGrad.addColorStop(1, '#2D1E46');
        ctx2d.fillStyle = heroGrad;
        ctx2d.fillRect(28, 62, w - 56, 108);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(28, 62, w - 56, 108);

        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(46, 80, 68, 16);
        ctx2d.fillStyle = '#09101A';
        ctx2d.font = 'bold 10px sans-serif';
        ctx2d.fillText('HDR10+ ULTRA', 50, 91, 60);

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('HORIZON ODYSSEY', 46, 126, 280);
        ctx2d.fillStyle = '#C4D6ED';
        ctx2d.font = '12px sans-serif';
        ctx2d.fillText('Featured Premiere  |  Dolby Vision  |  Spatial Audio', 46, 148, 320);

        const tileColors = ['#2F6FD6', '#C93B4B', '#3B8C5A', '#D4A24C', '#7B4FD6'];
        const tileLabels = ['STREAM', 'GAMES', 'MUSIC', 'SPORT', 'STORE'];
        const tileW = 82;
        const tileH = 74;
        const gap = 12;
        const startX = 28;
        const startY = 188;
        for (let i = 0; i < 5; i++) {
            const tx = startX + i * (tileW + gap);
            ctx2d.fillStyle = tileColors[i];
            ctx2d.fillRect(tx, startY, tileW, tileH);
            ctx2d.fillStyle = 'rgba(0,0,0,0.28)';
            ctx2d.fillRect(tx, startY + tileH - 22, tileW, 22);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 11px sans-serif';
            ctx2d.fillText(tileLabels[i], tx + 10, startY + tileH - 7, tileW - 20);
        }
    }, {
        width: 512, height: 288, transparent: false, roughness: 0.10, metalness: 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tv_body) matByName.mat_tv_body.color.set(p.body);
        if (matByName.mat_tv_trim) matByName.mat_tv_trim.color.set(p.trim);
        if (matByName.mat_tv_rear) matByName.mat_tv_rear.color.set(p.rear);
        if (matByName.mat_tv_fabric) matByName.mat_tv_fabric.color.set(p.fabric);
        if (matByName.mat_tv_rubber) matByName.mat_tv_rubber.color.set(p.rubber);
        if (matByName.mat_tv_glow) {
            matByName.mat_tv_glow.color.set(g);
            setDayEmissive(matByName.mat_tv_glow, g, 0.32);
            setNightEmissive(matByName.mat_tv_glow, g, 1.55);
        }
        if (matByName.mat_tv_screen_ui) {
            setDayEmissive(matByName.mat_tv_screen_ui, '#FFFFFF', 0.42);
            setNightEmissive(matByName.mat_tv_screen_ui, '#FFFFFF', 1.15);
        }
    });

    const standGroup = [];
    if (standStyle === 'center_pedestal') {
        const baseMesh = markNamedPart(makeMesh(
            'tv_pedestal_base',
            bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.010 * S, 3, roleProfile.smoothness)),
            matTrim
        ));
        baseMesh.position.set(0, L.footPadH + L.baseH * 0.5, L.baseZ);
        animGroup.add(baseMesh);
        standGroup.push(baseMesh);

        const baseTopPlate = makeMesh(
            'tv_pedestal_inlay',
            makeRoundedBox(L.baseW * 0.86, 0.008 * S, L.baseD * 0.78, 0.004 * S, 2, 2.6),
            matBody
        );
        baseTopPlate.position.set(0, L.footPadH + L.baseH + 0.002 * S, L.baseZ);
        animGroup.add(baseTopPlate);

        const padGeo = makeRoundedBox(0.055 * S, L.footPadH, 0.045 * S, 0.003 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pad = makeMesh(`tv_base_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
                pad.position.set(sx * (L.baseW * 0.40), L.footPadH * 0.5, L.baseZ + sz * (L.baseD * 0.36));
                animGroup.add(pad);
            }
        }
        padGeo.dispose();

        const neckH = L.swivelY - (L.footPadH + L.baseH) + 0.06 * S;
        const neck = markNamedPart(makeMesh(
            'tv_pedestal_neck',
            makeRoundedBox(0.11 * S, neckH, 0.052 * S, 0.014 * S, 2, 2.55),
            matBody
        ));
        neck.position.set(0, L.footPadH + L.baseH + neckH * 0.5 - 0.012 * S, L.swivelZ - 0.028 * S);
        animGroup.add(neck);
        standGroup.push(neck);

        const neckTrim = makeMesh(
            'tv_neck_spine_trim',
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, neckH * 0.84, 0.016 * S, 0.005 * S, 2, 2.6)),
            matTrim
        );
        neckTrim.position.set(0, neck.position.y, neck.position.z - 0.026 * S);
        animGroup.add(neckTrim);

        const cableClip = makeMesh(
            'tv_cable_clip',
            makeRoundedBox(0.044 * S, 0.048 * S, 0.028 * S, 0.007 * S, 2, 2.5),
            matRubber
        );
        cableClip.position.set(0, L.footPadH + L.baseH + 0.065 * S, neck.position.z - 0.036 * S);
        animGroup.add(cableClip);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `tv_neck_gusset_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.075 * S, L.footPadH + L.baseH, L.baseZ + 0.02 * S],
                [sx * 0.045 * S, L.panelBotY + 0.02 * S, L.swivelZ - 0.02 * S],
                0.012 * S, matTrim, { parent: animGroup, embed: 0.015 * S }
            );
        }
    } else {
        const footX = L.panelW * 0.34;
        const padGeo = makeRoundedBox(0.034 * S, L.footPadH, 0.044 * S, 0.003 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const fx = sx * footX;
            const yoke = markNamedPart(makeMesh(
                `tv_foot_yoke_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.068 * S, 0.010 * S, 2, 2.55)),
                matBody
            ));
            yoke.position.set(fx, L.panelBotY + 0.004 * S, -0.014 * S);
            animGroup.add(yoke);
            standGroup.push(yoke);

            const legF = makeStrutBetween(
                `tv_foot_leg_f_${tag}`,
                [fx, L.panelBotY, -0.004 * S],
                [fx + sx * 0.032 * S, L.footPadH + 0.006 * S, 0.095 * S],
                [0.015 * S, 0.011 * S], matTrim, { parent: animGroup, embed: 0.014 * S }
            );
            const legB = makeStrutBetween(
                `tv_foot_leg_b_${tag}`,
                [fx, L.panelBotY, -0.022 * S],
                [fx + sx * 0.032 * S, L.footPadH + 0.006 * S, -0.145 * S],
                [0.015 * S, 0.011 * S], matTrim, { parent: animGroup, embed: 0.014 * S }
            );
            standGroup.push(legF, legB);

            const padF = makeMesh(`tv_foot_pad_f_${tag}`, padGeo, matRubber);
            padF.position.set(fx + sx * 0.032 * S, L.footPadH * 0.5, 0.095 * S);
            const padB = makeMesh(`tv_foot_pad_b_${tag}`, padGeo, matRubber);
            padB.position.set(fx + sx * 0.032 * S, L.footPadH * 0.5, -0.145 * S);
            animGroup.add(padF, padB);
        }
        padGeo.dispose();

        const cableClip = makeMesh(
            'tv_foot_cable_clip',
            makeRoundedBox(0.032 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.5),
            matRubber
        );
        cableClip.position.set(-footX - 0.015 * S, L.panelBotY * 0.52, -0.088 * S);
        animGroup.add(cableClip);
    }

    const screenSwivelPivot = markNamedPart(mountPivotAtLocal('screen_swivel_pivot', animGroup, [0, L.swivelY, L.swivelZ], {
        role: 'display_swivel',
        order: 'YXZ',
        axes: standStyle === 'center_pedestal' ? ['x', 'y'] : ['x'],
        limitsDeg: standStyle === 'center_pedestal' ? { x: [-5, 10], y: [-25, 25] } : { x: [-3, 5] }
    }));

    const localPanelY = L.panelCenterY - L.swivelY;
    const localPanelZ = -L.swivelZ;

    const tvChassis = markNamedPart(makeMesh(
        'tv_display_chassis',
        makeRoundedBox(L.panelW, L.panelH, L.panelD, 0.012 * S, 3, roleProfile.smoothness),
        matBody
    ));
    tvChassis.position.set(0, localPanelY, localPanelZ);
    screenSwivelPivot.add(tvChassis);

    const uiOffsetY = (L.chinH - L.bezelT) * 0.5;
    mountSurfaceDecal('tv_screen_ui', tvChassis, matScreenUI, [L.screenW, L.screenH], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, uiOffsetY],
        parent: screenSwivelPivot
    });

    const bezelZ = localPanelZ + L.panelD * 0.5 + 0.004 * S;
    const topBezel = makeMesh('tv_bezel_top', bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.004 * S, L.bezelT, 0.014 * S, 0.004 * S, 2, 2.6)), matTrim);
    topBezel.position.set(0, localPanelY + L.panelH * 0.5 - L.bezelT * 0.5 + 0.002 * S, bezelZ);
    const botChin = markNamedPart(makeMesh('tv_bezel_chin', bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.004 * S, L.chinH, 0.016 * S, 0.005 * S, 2, 2.6)), matTrim));
    botChin.position.set(0, localPanelY - L.panelH * 0.5 + L.chinH * 0.5 - 0.002 * S, bezelZ + 0.001 * S);
    const sideBezelH = L.panelH - L.bezelT - L.chinH;
    const sideBezelY = localPanelY + uiOffsetY;
    for (const sx of [-1, 1]) {
        const sideBezel = makeMesh(
            `tv_bezel_side_${sx > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.bezelT, sideBezelH, 0.014 * S, 0.004 * S, 2, 2.6)),
            matTrim
        );
        sideBezel.position.set(sx * (L.panelW * 0.5 - L.bezelT * 0.5 + 0.002 * S), sideBezelY, bezelZ);
        screenSwivelPivot.add(sideBezel);
    }
    screenSwivelPivot.add(topBezel, botChin);

    const sensorPod = markNamedPart(makeMesh(
        'tv_ir_sensor_pod',
        makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.6),
        matBody
    ));
    sensorPod.position.set(0, localPanelY - L.panelH * 0.5 - 0.006 * S, localPanelZ + 0.008 * S);
    const sensorLens = makeMesh('tv_ir_sensor_glass', makeRoundedBox(0.068 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.6), matGlass, false);
    sensorLens.position.set(0, sensorPod.position.y, sensorPod.position.z + 0.010 * S);
    const statusLed = makeMesh('tv_status_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matGlow, false);
    statusLed.position.set(0.032 * S, sensorPod.position.y, sensorPod.position.z + 0.012 * S);
    screenSwivelPivot.add(sensorPod, sensorLens, statusLed);

    const rearBoxY = localPanelY - L.panelH * 0.5 + L.rearBoxH * 0.5 + 0.036 * S;
    const rearBoxZ = localPanelZ - L.panelD * 0.5 - L.rearBoxD * 0.5 + 0.008 * S;
    const rearHousing = markNamedPart(makeMesh(
        'tv_rear_electronics_bay',
        makeRoundedBox(L.rearBoxW, L.rearBoxH, L.rearBoxD, 0.016 * S, 3, 2.5),
        matRear
    ));
    rearHousing.position.set(0, rearBoxY, rearBoxZ);
    screenSwivelPivot.add(rearHousing);

    const rearBackFaceZ = rearBoxZ - L.rearBoxD * 0.5;
    const vesaPlate = markNamedPart(makeMesh(
        'tv_rear_vesa_bay',
        makeRecessedPanel(0.28 * S, 0.24 * S, 0.018 * S, 0.020 * S, 0.010 * S, 0.004 * S),
        matBody
    ));
    vesaPlate.rotation.y = Math.PI;
    vesaPlate.position.set(0, rearBoxY + 0.02 * S, rearBackFaceZ - 0.003 * S);
    screenSwivelPivot.add(vesaPlate);

    const rBoss = 0.010 * S;
    const bossGeo = new THREE.CylinderGeometry(rBoss, rBoss, 0.012 * S, 8);
    bossGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const boss = makeMesh(`tv_vesa_boss_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bossGeo, matTrim);
            boss.position.set(sx * 0.095 * S, rearBoxY + 0.02 * S + sy * 0.075 * S, rearBackFaceZ - 0.007 * S);
            screenSwivelPivot.add(boss);
        }
    }
    bossGeo.dispose();

    const ventSlatGeo = makeRoundedBox(L.rearBoxW * 0.62, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`tv_rear_vent_slat_${i + 1}`, ventSlatGeo, matBody);
        slat.position.set(0, rearBoxY + L.rearBoxH * 0.34 + i * 0.016 * S, rearBackFaceZ - 0.002 * S);
        screenSwivelPivot.add(slat);
    }
    ventSlatGeo.dispose();

    const ioBayX = -L.rearBoxW * 0.32;
    const ioBay = markNamedPart(makeMesh(
        'tv_rear_io_bay',
        makeRecessedPanel(0.14 * S, 0.16 * S, 0.016 * S, 0.014 * S, 0.009 * S, 0.003 * S),
        matBody
    ));
    ioBay.rotation.y = Math.PI;
    ioBay.position.set(ioBayX, rearBoxY - 0.02 * S, rearBackFaceZ - 0.002 * S);
    screenSwivelPivot.add(ioBay);

    const portGeo = makeRoundedBox(0.026 * S, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const port = makeMesh(`tv_io_port_${i + 1}`, portGeo, matTrim);
        port.position.set(ioBayX + (i % 2 === 0 ? -0.024 * S : 0.024 * S), rearBoxY + 0.022 * S - Math.floor(i / 2) * 0.036 * S, rearBackFaceZ - 0.004 * S);
        screenSwivelPivot.add(port);
    }
    portGeo.dispose();

    const ambilightTop = makeMesh('tv_ambilight_top', makeRoundedBox(L.panelW * 0.72, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.6), matGlow, false);
    ambilightTop.position.set(0, localPanelY + L.panelH * 0.42, localPanelZ - L.panelD * 0.5 - 0.004 * S);
    screenSwivelPivot.add(ambilightTop);
    for (const sx of [-1, 1]) {
        const ambilightSide = makeMesh(
            `tv_ambilight_side_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.012 * S, L.panelH * 0.64, 0.010 * S, 0.004 * S, 1, 2.6),
            matGlow, false
        );
        ambilightSide.position.set(sx * (L.panelW * 0.44), localPanelY + 0.02 * S, localPanelZ - L.panelD * 0.5 - 0.004 * S);
        screenSwivelPivot.add(ambilightSide);
    }

    const soundbarNodes = [];
    if (hasSoundbar) {
        const sbY = L.footPadH + L.sbH * 0.5;
        const sbBody = markNamedPart(makeMesh(
            'tv_soundbar_body',
            makeRoundedBox(L.sbW, L.sbH, L.sbD, 0.016 * S, 3, roleProfile.smoothness),
            matFabric
        ));
        sbBody.position.set(0, sbY, L.sbZ);
        animGroup.add(sbBody);
        soundbarNodes.push(sbBody);

        const sbCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.sbH + 0.003 * S, L.sbD + 0.003 * S, 0.010 * S, 2, 2.6));
        for (const sx of [-1, 1]) {
            const cap = makeMesh(`tv_soundbar_cap_${sx > 0 ? 'l' : 'r'}`, sbCapGeo, matTrim);
            cap.position.set(sx * (L.sbW * 0.5 - 0.010 * S), sbY, L.sbZ);
            animGroup.add(cap);
            soundbarNodes.push(cap);
        }
        sbCapGeo.dispose();

        const sbLed = makeMesh('tv_soundbar_led', makeRoundedBox(0.11 * S, 0.007 * S, 0.006 * S, 0.002 * S, 1, 2.6), matGlow, false);
        sbLed.position.set(0, sbY, L.sbZ + L.sbD * 0.5 + 0.002 * S);
        animGroup.add(sbLed);

        const rBtn = 0.008 * S;
        const btnGeo = new THREE.CylinderGeometry(rBtn, rBtn, 0.005 * S, 8);
        for (let i = 0; i < 4; i++) {
            const btn = makeMesh(`tv_soundbar_btn_${i + 1}`, btnGeo, matTrim);
            btn.position.set((-1.5 + i) * 0.028 * S, sbY + L.sbH * 0.5 + 0.002 * S, L.sbZ);
            animGroup.add(btn);
        }
        btnGeo.dispose();

        const sbPadGeo = makeRoundedBox(0.040 * S, L.footPadH, 0.044 * S, 0.003 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const sbPad = makeMesh(`tv_soundbar_pad_${sx > 0 ? 'l' : 'r'}`, sbPadGeo, matRubber);
            sbPad.position.set(sx * (L.sbW * 0.38), L.footPadH * 0.5, L.sbZ);
            animGroup.add(sbPad);
        }
        sbPadGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.panelBotY + L.panelH + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', screenSwivelPivot, [0, localPanelY + L.panelH * 0.5, localPanelZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cable_port', screenSwivelPivot, [ioBayX, rearBoxY - 0.02 * S, rearBackFaceZ - 0.006 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([tvChassis, rearHousing], { name: 'col_tv_panel', type: 'box', parentNode: screenSwivelPivot, layer: 'prop' });
    addAutoCollider(standGroup, { name: 'col_tv_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (soundbarNodes.length > 0) {
        addAutoCollider(soundbarNodes, { name: 'col_tv_soundbar', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}