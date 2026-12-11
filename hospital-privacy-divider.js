// Asset: hospital_privacy_divider | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Role: Clinical Lab Pro folding ward privacy screen with articulated hinges, rolling casters, pleated antimicrobial curtains & chart caddy.

export const meta = {
    id: 'hospital_privacy_divider',
    name: 'Hospital Privacy Divider',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['privacy_screen', 'folding_divider', 'rolling_casters', 'chart_holder'],
    sceneTags: ['hospital', 'clinic', 'medical', 'divider', 'screen', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ward_mint', options: ['ward_mint', 'pediatric_sky', 'clinical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelCount: { type: 'select', group: 'structure', default: '3_panel', options: ['3_panel', '4_panel'] },
        hasChartCaddy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ward Mint 3-Panel', values: { colorway: 'ward_mint', accentColor: '', panelCount: '3_panel', hasChartCaddy: true, openAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Folded Compact Screen', values: { colorway: 'clinical_slate', accentColor: '', panelCount: '3_panel', hasChartCaddy: false, openAmount: 0.75, nightMode: false, scale: 0.88 } },
        grand_max: { label: '4-Panel Pediatric Ward', values: { colorway: 'pediatric_sky', accentColor: '', panelCount: '4_panel', hasChartCaddy: true, openAmount: 0.15, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Shift Isolation', values: { colorway: 'ward_mint', accentColor: '#00E5FF', panelCount: '4_panel', hasChartCaddy: true, openAmount: 0.45, nightMode: true, scale: 1.04 } },
        alt_silhouette: { label: 'Minimal 4-Panel Slate', values: { colorway: 'clinical_slate', accentColor: '#FF9E2C', panelCount: '4_panel', hasChartCaddy: false, openAmount: 0.35, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['hospital_rolling_bed', 'medical_crash_cart', 'clinic_iv_drip_stand', 'hospital_bedside_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ward_mint', 'pediatric_sky', 'clinical_slate'], 'ward_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelCount = pick(options.panelCount, ['3_panel', '4_panel'], '3_panel');
    const hasChartCaddy = options.hasChartCaddy !== undefined ? Boolean(options.hasChartCaddy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, panelCount, hasChartCaddy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ward_mint: { fabric: '#7AC4B4', fabricDark: '#5BA394', shell: '#F2F6F8', metal: '#C2CDD6', rubber: '#323842', glass: '#B5E4F4', glow: '#00E5FF', badge: '#2D8A78' },
        pediatric_sky: { fabric: '#7DB5E8', fabricDark: '#5893CA', shell: '#F7F9FC', metal: '#C8D2DC', rubber: '#3A424E', glass: '#C6E9FF', glow: '#4DE8B0', badge: '#2F6FD6' },
        clinical_slate: { fabric: '#8E9AA8', fabricDark: '#6C7886', shell: '#EAEFF2', metal: '#B8C4D0', rubber: '#282E36', glass: '#A8D8EE', glow: '#FF9E2C', badge: '#465466' }
    };
    const pal = PALETTES[colorway] || PALETTES.ward_mint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        isFourPanel: panelCount === '4_panel',
        hasChartCaddy,
        panelW: 0.56 * S,
        totalH: 1.78 * S,
        casterH: 0.11 * S,
        footY: 0.14 * S,
        railBotY: 0.28 * S,
        railMidY: 1.46 * S,
        railTopY: 1.74 * S,
        rTube: 0.017 * S,
        rHinge: 0.014 * S,
        hingeGap: 0.022 * S,
        curtainThick: 0.024 * S,
        footD: 0.34 * S,
        rWheel: 0.036 * S,
        wheelW: 0.022 * S,
        caddyW: 0.30 * S,
        caddyH: 0.24 * S,
        caddyD: 0.075 * S,
        foldAngleRad: openAmount * 1.18,
        extFoldAngleRad: openAmount * 1.52
    });

    const matFabric = makeMat('mat_divider_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matFabricTrim = makeMat('mat_divider_fabric_trim', 'cloth_accent', {
        color: pal.fabricDark, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matShell = makeMat('mat_divider_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.04, weathering: 'none'
    });
    const matMetal = makeMat('mat_divider_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_divider_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_divider_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_divider_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalWardSign = makeCanvasDecal('decal_ward_sign', (ctx, w, h) => {
        ctx.fillStyle = '#F4F8FA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.badge;
        ctx.fillRect(0, 0, w * 0.24, h);
        ctx.fillStyle = '#FFFFFF';
        const cx = w * 0.12, cy = h * 0.50, arm = h * 0.28, bar = h * 0.10;
        ctx.fillRect(cx - bar, cy - arm, bar * 2, arm * 2);
        ctx.fillRect(cx - arm, cy - bar, arm * 2, bar * 2);
        ctx.fillStyle = '#1E2A35';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('WARD PRIVACY', w * 0.29, h * 0.46, w * 0.66);
        ctx.fillStyle = '#526575';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('CLINICAL ZONE · BED 04', w * 0.29, h * 0.76, w * 0.66);
        ctx.strokeStyle = pal.badge;
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.04, transparent: false });

    const decalChart = makeCanvasDecal('decal_patient_chart', (ctx, w, h) => {
        ctx.fillStyle = '#FCFDFD';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2D8A78';
        ctx.fillRect(0, 0, w, h * 0.18);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('VITALS CHART', 18, h * 0.12, w - 36);
        ctx.strokeStyle = '#C8D6DF';
        ctx.lineWidth = 3;
        for (let i = 1; i <= 5; i++) {
            const ly = h * (0.22 + i * 0.13);
            ctx.beginPath(); ctx.moveTo(16, ly); ctx.lineTo(w - 16, ly); ctx.stroke();
        }
        ctx.strokeStyle = '#E0485A';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(18, h * 0.48);
        ctx.lineTo(w * 0.28, h * 0.48);
        ctx.lineTo(w * 0.36, h * 0.32);
        ctx.lineTo(w * 0.44, h * 0.62);
        ctx.lineTo(w * 0.52, h * 0.48);
        ctx.lineTo(w - 18, h * 0.48);
        ctx.stroke();
        ctx.fillStyle = '#3A4A58';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('HR: 72 BPM   SpO2: 99%', 18, h * 0.86, w - 36);
    }, { width: 256, height: 320, roughness: 0.68, metalness: 0.02, transparent: false });

    const decalRearCare = makeCanvasDecal('decal_rear_care', (ctx, w, h) => {
        ctx.fillStyle = '#EDF3F6';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#334250';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ANTIMICROBIAL SCREEN', w * 0.5, h * 0.42, w - 24);
        ctx.fillStyle = '#5B6C7C';
        ctx.font = '24px sans-serif';
        ctx.fillText('LOCK CASTERS BEFORE USE', w * 0.5, h * 0.74, w - 24);
        ctx.strokeStyle = '#9BB0BE';
        ctx.lineWidth = 6;
        ctx.strokeRect(3, 3, w - 6, h - 6);
    }, { width: 512, height: 160, roughness: 0.44, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ward_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_divider_fabric) matByName.mat_divider_fabric.color.set(p.fabric);
        if (matByName.mat_divider_fabric_trim) matByName.mat_divider_fabric_trim.color.set(p.fabricDark);
        if (matByName.mat_divider_shell) matByName.mat_divider_shell.color.set(p.shell);
        if (matByName.mat_divider_metal) matByName.mat_divider_metal.color.set(p.metal);
        if (matByName.mat_divider_glass) matByName.mat_divider_glass.color.set(p.glass);
        if (matByName.mat_divider_glow) {
            matByName.mat_divider_glow.color.set(g);
            setDayEmissive(matByName.mat_divider_glow, g, 0.22);
            setNightEmissive(matByName.mat_divider_glow, g, 1.55);
        }
    });

    const wheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.85, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.28], [L.rWheel, L.wheelW * 0.28],
        [L.rWheel * 0.85, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], 12);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.58], [L.rWheel * 0.46, -L.wheelW * 0.58],
        [L.rWheel * 0.46, L.wheelW * 0.58], [0, L.wheelW * 0.58]
    ], 10);
    const postGeo = makeLatheProfile([
        [0, L.footY - 0.01 * S], [L.rTube, L.footY - 0.01 * S],
        [L.rTube, L.railTopY + 0.015 * S], [L.rTube * 0.72, L.railTopY + 0.032 * S],
        [0, L.railTopY + 0.035 * S]
    ], 10);
    const hingeGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rHinge, -0.045 * S], [L.rHinge * 1.15, -0.025 * S],
        [L.rHinge * 1.15, 0.025 * S], [L.rHinge, 0.045 * S], [0, 0.045 * S]
    ], 10);

    function addCasterAssembly(prefix, parent, cx, cz) {
        const casterGrp = makeGroup(`${prefix}_caster`);
        casterGrp.position.set(cx, 0, cz);
        const wheel = makeMesh(`${prefix}_wheel`, wheelGeo, matRubber);
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(0, L.rWheel, 0);
        const hub = makeMesh(`${prefix}_hub`, hubGeo, matMetal);
        hub.rotation.z = Math.PI * 0.5;
        hub.position.set(0, L.rWheel, 0);
        const fork = makeMesh(`${prefix}_fork`, makeRoundedBox(0.036 * S, 0.068 * S, 0.042 * S, 0.008 * S, 1, 2.5), matMetal);
        fork.position.set(0, L.rWheel + 0.044 * S, 0);
        const stem = makeMesh(`${prefix}_stem`, makeRoundedBox(0.028 * S, 0.044 * S, 0.028 * S, 0.006 * S, 1, 2.5), matShell);
        stem.position.set(0, L.footY - 0.018 * S, 0);
        const brake = makeMesh(`${prefix}_brake`, makeRoundedBox(0.024 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.4), matRubber);
        brake.position.set(0, L.rWheel + 0.032 * S, 0.028 * S);
        brake.rotation.x = 0.25;
        casterGrp.add(wheel, hub, fork, stem, brake);
        parent.add(casterGrp);
        return casterGrp;
    }

    function addHingePair(prefix, parent, hx) {
        for (const [idx, hy] of [0.46 * S, 1.42 * S].entries()) {
            const barrel = makeMesh(`${prefix}_knuckle_${idx}`, hingeGeo, matMetal);
            barrel.position.set(hx, hy, 0);
            const strap = makeMesh(`${prefix}_strap_${idx}`, makeRoundedBox(L.hingeGap * 2.2, 0.052 * S, 0.018 * S, 0.005 * S, 1, 2.5), matShell);
            strap.position.set(hx, hy, 0);
            parent.add(barrel, strap);
        }
    }

    function buildScreenPanel(prefix, parent, centerX, hasLeftFoot, hasRightFoot) {
        const innerW = L.panelW - L.rTube * 2.4;
        const leftX = centerX - L.panelW * 0.5 + L.rTube;
        const rightX = centerX + L.panelW * 0.5 - L.rTube;

        const postL = markNamedPart(makeMesh(`${prefix}_post_l`, postGeo, matMetal));
        postL.position.set(leftX, 0, 0);
        const postR = makeMesh(`${prefix}_post_r`, postGeo, matMetal);
        postR.position.set(rightX, 0, 0);
        parent.add(postL, postR);

        makeStrutBetween(`${prefix}_rail_top`, [leftX, L.railTopY, 0], [rightX, L.railTopY, 0], L.rTube * 0.92, matMetal, { parent, embed: 0.012 * S });
        makeStrutBetween(`${prefix}_rail_mid`, [leftX, L.railMidY, 0], [rightX, L.railMidY, 0], L.rTube * 0.85, matMetal, { parent, embed: 0.012 * S });
        makeStrutBetween(`${prefix}_rail_bot`, [leftX, L.railBotY, 0], [rightX, L.railBotY, 0], L.rTube * 0.92, matMetal, { parent, embed: 0.012 * S });

        const capTopL = makeMesh(`${prefix}_cap_l`, makeRoundedBox(0.042 * S, 0.044 * S, 0.042 * S, 0.012 * S, 2, 2.4), matShell);
        capTopL.position.set(leftX, L.railTopY + 0.014 * S, 0);
        const capTopR = makeMesh(`${prefix}_cap_r`, makeRoundedBox(0.042 * S, 0.044 * S, 0.042 * S, 0.012 * S, 2, 2.4), matShell);
        capTopR.position.set(rightX, L.railTopY + 0.014 * S, 0);
        parent.add(capTopL, capTopR);

        const skylightH = L.railTopY - L.railMidY - L.rTube * 1.4;
        const skylightY = (L.railTopY + L.railMidY) * 0.5;
        const skylight = makeMesh(`${prefix}_skylight`, makeRoundedBox(innerW + 0.012 * S, skylightH, 0.012 * S, 0.004 * S, 1, 2.6), matGlass, false);
        skylight.position.set(centerX, skylightY, 0);
        parent.add(skylight);

        const curtainH = L.railMidY - L.railBotY - 0.055 * S;
        const curtainY = (L.railMidY + L.railBotY) * 0.5 - 0.012 * S;
        const curtainW = innerW - 0.008 * S;
        const curtain = markNamedPart(makeMesh(`${prefix}_curtain`, bakeConvexEdgeHighlight(makeRoundedBox(curtainW, curtainH, L.curtainThick, 0.009 * S, 2, 2.3)), matFabric));
        curtain.position.set(centerX, curtainY, 0);
        parent.add(curtain);

        const hemBand = makeMesh(`${prefix}_hem_band`, makeRoundedBox(curtainW + 0.004 * S, 0.075 * S, L.curtainThick + 0.006 * S, 0.006 * S, 1, 2.4), matFabricTrim);
        hemBand.position.set(centerX, L.railBotY + 0.056 * S, 0);
        parent.add(hemBand);

        const pleatCount = 3;
        for (let i = 0; i < pleatCount; i++) {
            const u = (i + 1) / (pleatCount + 1) - 0.5;
            const px = centerX + u * curtainW * 0.92;
            const pleat = makeMesh(`${prefix}_pleat_${i}`, makeRoundedBox(0.022 * S, curtainH - 0.06 * S, L.curtainThick + 0.012 * S, 0.008 * S, 1, 2.3), matFabricTrim);
            pleat.position.set(px, curtainY + 0.01 * S, 0);
            parent.add(pleat);
        }

        const grommetCount = 4;
        for (let g = 0; g < grommetCount; g++) {
            const gx = centerX + ((g / (grommetCount - 1)) - 0.5) * (curtainW * 0.82);
            const hook = makeMesh(`${prefix}_grommet_${g}`, makeRoundedBox(0.016 * S, 0.052 * S, 0.026 * S, 0.005 * S, 1, 2.5), matShell);
            hook.position.set(gx, L.railMidY - 0.024 * S, 0);
            parent.add(hook);
        }

        const addOutrigger = (sideTag, fx) => {
            const footBar = makeMesh(`${prefix}_foot_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, L.footD, 0.010 * S, 2, 2.5)), matShell);
            footBar.position.set(fx, L.footY, 0);
            parent.add(footBar);
            addCasterAssembly(`${prefix}_${sideTag}_f`, parent, fx, L.footD * 0.5 - 0.032 * S);
            addCasterAssembly(`${prefix}_${sideTag}_b`, parent, fx, -L.footD * 0.5 + 0.032 * S);
        };
        if (hasLeftFoot) addOutrigger('l', leftX);
        if (hasRightFoot) addOutrigger('r', rightX);

        return { curtain, skylight, leftX, rightX, centerX };
    }

    const centerPanel = buildScreenPanel('panel_center', animGroup, 0, true, true);

    const signBacking = markNamedPart(makeMesh('ward_sign_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.12 * S, 0.018 * S, 0.005 * S, 2, 2.5)), matShell));
    signBacking.position.set(0, L.railMidY + 0.002 * S, L.rTube + 0.010 * S);
    animGroup.add(signBacking);
    mountSurfaceDecal('ward_sign_face', signBacking, decalWardSign, [0.29 * S, 0.105 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup });

    const rearBar = markNamedPart(makeMesh('rear_push_handle', makeRoundedBox(0.36 * S, 0.026 * S, 0.026 * S, 0.009 * S, 1, 2.5), matRubber));
    rearBar.position.set(0, 1.02 * S, -L.curtainThick * 0.5 - 0.048 * S);
    animGroup.add(rearBar);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`rear_handle_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.16 * S, 1.02 * S, -0.006 * S], [sgn * 0.16 * S, 1.02 * S, -L.curtainThick * 0.5 - 0.046 * S], 0.010 * S, matMetal, { parent: animGroup, embed: 0.010 * S });
    }

    const rearPlaque = makeMesh('rear_hygiene_plaque', makeRoundedBox(0.28 * S, 0.088 * S, 0.014 * S, 0.004 * S, 1, 2.5), matShell);
    rearPlaque.position.set(0, L.railMidY, -L.rTube - 0.008 * S);
    animGroup.add(rearPlaque);
    mountSurfaceDecal('rear_hygiene_face', rearPlaque, decalRearCare, [0.255 * S, 0.074 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup });

    const statusPod = markNamedPart(makeMesh('privacy_status_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.044 * S, 0.010 * S, 2, 2.4)), matShell));
    statusPod.position.set(0, L.railTopY + 0.024 * S, 0);
    const statusLed = makeMesh('privacy_status_led', makeRoundedBox(0.12 * S, 0.014 * S, 0.048 * S, 0.005 * S, 1, 2.5), matGlow, false);
    statusLed.position.set(0, L.railTopY + 0.024 * S, 0);
    animGroup.add(statusPod, statusLed);

    if (L.hasChartCaddy) {
        const caddyY = 1.04 * S;
        const caddyZ = L.curtainThick * 0.5 + L.caddyD * 0.5 + 0.014 * S;
        const caddy = markNamedPart(makeMesh('chart_caddy_pocket', makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.016 * S, L.caddyH * 0.78, 0.006 * S, { upAxis: '+y' }), matShell));
        caddy.position.set(-0.04 * S, caddyY, caddyZ);
        animGroup.add(caddy);
        for (const hx of [-0.14 * S, 0.06 * S]) {
            makeStrutBetween(`caddy_hook_${hx < 0 ? 'l' : 'r'}`, [hx, caddyY + L.caddyH * 0.44, L.curtainThick * 0.5], [hx, caddyY + L.caddyH * 0.44, caddyZ - L.caddyD * 0.40], 0.008 * S, matMetal, { parent: animGroup, embed: 0.010 * S });
        }
        const board = markNamedPart(makeMesh('patient_clipboard', makeRoundedBox(0.20 * S, 0.25 * S, 0.012 * S, 0.004 * S, 1, 2.6), matRubber));
        board.position.set(-0.04 * S, caddyY + 0.08 * S, caddyZ + 0.004 * S);
        board.rotation.set(-0.08, 0, 0.04);
        const clip = makeMesh('clipboard_clip', makeRoundedBox(0.08 * S, 0.028 * S, 0.018 * S, 0.004 * S, 1, 2.5), matMetal);
        clip.position.set(-0.044 * S, caddyY + 0.195 * S, caddyZ + 0.018 * S);
        clip.rotation.set(-0.08, 0, 0.04);
        animGroup.add(board, clip);
        mountSurfaceDecal('patient_chart_sheet', board, decalChart, [0.175 * S, 0.215 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup });

        const bottleGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.034 * S, 0.11 * S], [0.015 * S, 0.135 * S],
            [0.015 * S, 0.165 * S], [0, 0.165 * S]
        ], 10);
        const bottle = makeMesh('sanitizer_bottle', bottleGeo, matGlass, false);
        bottle.position.set(0.145 * S, caddyY - 0.04 * S, caddyZ - 0.004 * S);
        const nozzle = makeMesh('sanitizer_nozzle', makeRoundedBox(0.018 * S, 0.016 * S, 0.048 * S, 0.004 * S, 1, 2.5), matShell);
        nozzle.position.set(0.145 * S, caddyY + 0.128 * S, caddyZ + 0.012 * S);
        const holder = makeMesh('sanitizer_holder', makeRoundedBox(0.078 * S, 0.068 * S, 0.078 * S, 0.008 * S, 1, 2.5), matShell);
        holder.position.set(0.145 * S, caddyY - 0.012 * S, caddyZ - 0.004 * S);
        animGroup.add(bottle, nozzle, holder);
        bottleGeo.dispose();
    }

    const leftHingeX = -L.panelW * 0.5 - L.hingeGap * 0.5;
    addHingePair('hinge_l', animGroup, leftHingeX);
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [leftHingeX, 0, 0], {
        role: 'hinge_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-135, 135] }, defaultOpenRatio: openAmount
    }));
    const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, L.foldAngleRad, 0] });
    buildScreenPanel('panel_left', doorLOffset, -L.panelW * 0.5 - L.hingeGap * 0.5, true, false);

    const rightHingeX = L.panelW * 0.5 + L.hingeGap * 0.5;
    addHingePair('hinge_r', animGroup, rightHingeX);
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [rightHingeX, 0, 0], {
        role: 'hinge_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-135, 135] }, defaultOpenRatio: openAmount
    }));
    const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -L.foldAngleRad, 0] });
    buildScreenPanel('panel_right', doorROffset, L.panelW * 0.5 + L.hingeGap * 0.5, false, true);

    let doorExtOffset = null;
    if (L.isFourPanel) {
        const extHingeX = L.panelW + L.hingeGap;
        addHingePair('hinge_ext', doorROffset, extHingeX);
        const doorExtPivot = markNamedPart(mountPivotAtLocal('door_ext_pivot', doorROffset, [extHingeX, 0, 0], {
            role: 'hinge_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-135, 135] }, defaultOpenRatio: openAmount
        }));
        doorExtOffset = makeOffsetGroup(doorExtPivot, 'door_ext_offset', { rot: [0, L.extFoldAngleRad, 0] });
        buildScreenPanel('panel_ext', doorExtOffset, L.panelW * 0.5 + L.hingeGap * 0.5, false, true);
    }

    wheelGeo.dispose();
    hubGeo.dispose();
    postGeo.dispose();
    hingeGeo.dispose();

    addSocket('top_stack', animGroup, [0, L.railTopY + 0.044 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [-0.04 * S, 1.06 * S, L.curtainThick * 0.5 + 0.055 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', doorLOffset, [-L.panelW * 0.5 - L.hingeGap * 0.5, 1.25 * S, L.curtainThick * 0.5 + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([centerPanel.curtain, centerPanel.skylight, signBacking], { name: 'col_panel_center', type: 'box', parentNode: animGroup, pad: 0.02 * S, layer: 'prop' });
    addAutoCollider(doorLOffset, { name: 'col_panel_left', type: 'box', parentNode: doorLOffset, pad: 0.015 * S, layer: 'prop' });
    addAutoCollider(doorROffset, { name: 'col_panel_right', type: 'box', parentNode: doorROffset, pad: 0.015 * S, layer: 'prop' });
    if (doorExtOffset) {
        addAutoCollider(doorExtOffset, { name: 'col_panel_ext', type: 'box', parentNode: doorExtOffset, pad: 0.015 * S, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}