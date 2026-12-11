// Asset: hospital_privacy_divider | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Articulated 3-panel medical privacy screen on locking swivel casters with pleated vinyl curtains and optional chart caddy.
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
    affordances: ['privacy_screen', 'folding_wings', 'rolling_casters', 'medical_caddy'],
    sceneTags: ['hospital', 'clinic', 'medical', 'divider', 'screen', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_mint', options: ['clinical_mint', 'pediatric_sky', 'sterile_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.68, min: 0.56, max: 0.82, step: 0.04 },
        hasMedicalCaddy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Mint Ward Screen', values: { colorway: 'clinical_mint', accentColor: '', widthSpan: 0.68, hasMedicalCaddy: true, openAmount: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pediatric Screen', values: { colorway: 'pediatric_sky', accentColor: '', widthSpan: 0.56, hasMedicalCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Wide Folded ICU Enclosure', values: { colorway: 'sterile_slate', accentColor: '', widthSpan: 0.82, hasMedicalCaddy: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Shift Privacy Active', values: { colorway: 'clinical_mint', accentColor: '#00E5FF', widthSpan: 0.72, hasMedicalCaddy: true, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Streamlined Sky Wing Screen', values: { colorway: 'pediatric_sky', accentColor: '#FF9E2C', widthSpan: 0.76, hasMedicalCaddy: false, openAmount: 0.65, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['hospital_patient_bed', 'medical_crash_cart', 'iv_drip_stand', 'clinic_vital_monitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_mint', 'pediatric_sky', 'sterile_slate'], 'clinical_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.56, 0.82, 0.68);
    const hasMedicalCaddy = options.hasMedicalCaddy !== undefined ? Boolean(options.hasMedicalCaddy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasMedicalCaddy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_mint: { frame: '#EDF2F6', curtain: '#7FC8B6', trim: '#2A8C82', metal: '#C4CFD9', rubber: '#333A42', caddy: '#E4ECEF', glow: '#00E5FF' },
        pediatric_sky: { frame: '#F5F1E8', curtain: '#7DB8E8', trim: '#E86A58', metal: '#C8D2DC', rubber: '#3C4450', caddy: '#EFE8DC', glow: '#FF9E2C' },
        sterile_slate: { frame: '#56606E', curtain: '#A8B7C7', trim: '#2F6FD6', metal: '#CDD7E0', rubber: '#282D34', caddy: '#464F5B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_mint;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = roleProfile.smoothness || 2.5;

    const L = strictLayout({
        S,
        panelW: widthSpan * S,
        screenH: 1.78 * S,
        rTube: 0.020 * S,
        rWheel: 0.028 * S,
        rHinge: 0.014 * S,
        footY: 0.088 * S,
        footH: 0.036 * S,
        footW: 0.068 * S,
        footD: 0.36 * S,
        railBotY: 0.20 * S,
        railMidY: 0.62 * S,
        railTopY: 1.74 * S,
        hingeGap: 0.026 * S,
        hingeX: (widthSpan * 0.5 + 0.026) * S,
        hingeLowY: 0.44 * S,
        hingeHighY: 1.48 * S,
        foldRad: (0.28 + openAmount * 1.24)
    });

    const matFrame = makeMat('mat_divider_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.32
    });
    const matCurtain = makeMat('mat_divider_curtain', 'cloth_accent', {
        color: pal.curtain, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_divider_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.08
    });
    const matMetal = makeMat('mat_divider_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_divider_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matCaddy = makeMat('mat_divider_caddy', 'primary_surface', {
        color: pal.caddy, roughness: 0.42, metalness: 0.06
    });
    const matGlass = makeMat('mat_divider_bottle', 'glass_clear', {
        color: '#C8ECFA', roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_divider_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const headerDecalMat = makeCanvasDecal('decal_divider_header', (ctx, w, h) => {
        ctx.fillStyle = '#F4F8FA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(0, 0, w, h * 0.18);
        ctx.fillStyle = '#D93848';
        ctx.fillRect(w * 0.07, h * 0.44, w * 0.09, h * 0.16);
        ctx.fillRect(w * 0.10, h * 0.32, w * 0.03, h * 0.40);
        ctx.fillStyle = '#24303B';
        ctx.font = `bold ${Math.round(h * 0.26)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRIVACY SCREEN · WARD 04', w * 0.21, h * 0.52, w * 0.72);
        ctx.fillStyle = '#607080';
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.fillText('ANTIMICROBIAL BARRIER', w * 0.21, h * 0.78, w * 0.72);
    }, { width: 512, height: 128, roughness: 0.34, transparent: false });

    const chartDecalMat = makeCanvasDecal('decal_patient_chart', (ctx, w, h) => {
        ctx.fillStyle = '#FAFCFD';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2A8C82';
        ctx.fillRect(0, 0, w, h * 0.14);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.07)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('CARE CHART · BAY 04', w * 0.08, h * 0.07, w * 0.84);
        ctx.strokeStyle = '#D6E2E8';
        ctx.lineWidth = 3;
        for (let i = 0; i < 6; i++) {
            const ly = h * (0.24 + i * 0.09);
            ctx.beginPath();
            ctx.moveTo(w * 0.08, ly);
            ctx.lineTo(w * 0.92, ly);
            ctx.stroke();
        }
        ctx.strokeStyle = '#E04858';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.82);
        ctx.lineTo(w * 0.28, h * 0.82);
        ctx.lineTo(w * 0.35, h * 0.72);
        ctx.lineTo(w * 0.42, h * 0.90);
        ctx.lineTo(w * 0.50, h * 0.76);
        ctx.lineTo(w * 0.58, h * 0.82);
        ctx.lineTo(w * 0.92, h * 0.82);
        ctx.stroke();
    }, { width: 256, height: 320, roughness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_divider_frame) matByName.mat_divider_frame.color.set(p.frame);
        if (matByName.mat_divider_curtain) matByName.mat_divider_curtain.color.set(p.curtain);
        if (matByName.mat_divider_trim) matByName.mat_divider_trim.color.set(p.trim);
        if (matByName.mat_divider_metal) matByName.mat_divider_metal.color.set(p.metal);
        if (matByName.mat_divider_rubber) matByName.mat_divider_rubber.color.set(p.rubber);
        if (matByName.mat_divider_caddy) matByName.mat_divider_caddy.color.set(p.caddy);
        if (matByName.mat_divider_led) {
            matByName.mat_divider_led.color.set(g);
            setDayEmissive(matByName.mat_divider_led, g, 0.22);
            setNightEmissive(matByName.mat_divider_led, g, 1.55);
        }
    });

    const stileLen = L.railTopY - L.footY + 0.018 * S;
    const stileGeo = makeLatheProfile([
        [0, 0], [L.rTube, 0], [L.rTube, stileLen],
        [L.rTube * 0.72, stileLen + 0.012 * S], [0, stileLen + 0.016 * S]
    ], 12);
    const wheelGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rWheel * 0.85, -0.014 * S], [L.rWheel, -0.008 * S],
        [L.rWheel, 0.008 * S], [L.rWheel * 0.85, 0.014 * S], [0, 0.014 * S]
    ], 14);
    wheelGeo.rotateZ(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([
        [0, -0.017 * S], [L.rWheel * 0.45, -0.017 * S], [L.rWheel * 0.45, 0.017 * S], [0, 0.017 * S]
    ], 10);
    hubGeo.rotateZ(Math.PI * 0.5);
    const hingePinGeo = makeLatheProfile([
        [0, -0.036 * S], [L.rHinge, -0.036 * S], [L.rHinge, 0.036 * S], [0, 0.036 * S]
    ], 10);

    function buildCasterFoot(prefix, host, xPos) {
        const footBar = makeMesh(`${prefix}_foot_bar`, bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.012 * S, 2, smoothVal)), matFrame);
        footBar.position.set(xPos, L.footY, 0);
        host.add(footBar);

        const collar = makeMesh(`${prefix}_stile_collar`, makeRoundedBox(L.footW * 0.86, 0.028 * S, L.footW * 0.86, 0.008 * S, 1, 2.5), matTrim);
        collar.position.set(xPos, L.footY + L.footH * 0.5 + 0.008 * S, 0);
        host.add(collar);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const wz = sz * (L.footD * 0.5 - 0.048 * S);
            const fork = makeMesh(`${prefix}_fork_${zTag}`, makeRoundedBox(0.036 * S, 0.052 * S, 0.034 * S, 0.006 * S, 1, 2.5), matMetal);
            fork.position.set(xPos, L.rWheel + 0.026 * S, wz);
            const wheel = makeMesh(`${prefix}_wheel_${zTag}`, wheelGeo, matRubber);
            wheel.position.set(xPos, L.rWheel, wz);
            const hub = makeMesh(`${prefix}_hub_${zTag}`, hubGeo, matMetal);
            hub.position.set(xPos, L.rWheel, wz);
            host.add(fork, wheel, hub);
        }
        const brake = makeMesh(`${prefix}_brake_pedal`, makeRoundedBox(0.028 * S, 0.012 * S, 0.042 * S, 0.004 * S, 1, 2.5), matTrim);
        brake.position.set(xPos, L.rWheel + 0.028 * S, L.footD * 0.5 - 0.018 * S);
        brake.rotation.x = 0.28;
        host.add(brake);
    }

    function buildScreenPanel(prefix, host, xMin, xMax, footAtMin, footAtMax) {
        const xMid = (xMin + xMax) * 0.5;
        const spanW = xMax - xMin;
        const innerW = spanW - L.rTube * 2.2;

        const stileA = markNamedPart(makeMesh(`${prefix}_stile_a`, stileGeo, matFrame));
        stileA.position.set(xMin, L.footY - 0.008 * S, 0);
        const stileB = makeMesh(`${prefix}_stile_b`, stileGeo, matFrame);
        stileB.position.set(xMax, L.footY - 0.008 * S, 0);
        host.add(stileA, stileB);

        const railTop = makeMesh(`${prefix}_rail_top`, bakeConvexEdgeHighlight(makeRoundedBox(spanW + 0.024 * S, 0.034 * S, 0.036 * S, 0.012 * S, 2, smoothVal)), matFrame);
        railTop.position.set(xMid, L.railTopY, 0);
        const railBot = makeMesh(`${prefix}_rail_bot`, makeRoundedBox(spanW, 0.028 * S, 0.030 * S, 0.009 * S, 2, smoothVal), matFrame);
        railBot.position.set(xMid, L.railBotY, 0);
        const railMid = makeMesh(`${prefix}_rail_mid`, makeRoundedBox(spanW - 0.012 * S, 0.020 * S, 0.026 * S, 0.007 * S, 1, 2.5), matMetal);
        railMid.position.set(xMid, L.railMidY, 0);
        host.add(railTop, railBot, railMid);

        const curtainH = L.railTopY - L.railBotY - 0.095 * S;
        const curtainY = L.railBotY + 0.044 * S + curtainH * 0.5;
        const curtainGeo = makeSubdividedSheet(innerW - 0.016 * S, curtainH, 0.012 * S, {
            segX: 16, segY: 8, pleatAmp: 0.014 * S, pleatCount: 6, centered: true
        });
        const curtain = markNamedPart(makeMesh(`${prefix}_curtain`, curtainGeo, matCurtain));
        curtain.position.set(xMid, curtainY, 0);
        host.add(curtain);

        const hemBar = makeMesh(`${prefix}_hem_bar`, makeRoundedBox(innerW - 0.010 * S, 0.026 * S, 0.026 * S, 0.007 * S, 1, 2.5), matTrim);
        hemBar.position.set(xMid, L.railBotY + 0.044 * S, 0);
        host.add(hemBar);

        const clipCount = 5;
        for (let i = 0; i < clipCount; i++) {
            const t = (i + 0.5) / clipCount;
            const cx = xMin + L.rTube * 1.6 + t * (innerW - 0.028 * S);
            const clip = makeMesh(`${prefix}_clip_${i}`, makeRoundedBox(0.018 * S, 0.056 * S, 0.034 * S, 0.006 * S, 1, 2.5), matMetal);
            clip.position.set(cx, L.railTopY - 0.026 * S, 0);
            host.add(clip);
        }

        if (footAtMin) buildCasterFoot(`${prefix}_foot_min`, host, xMin);
        if (footAtMax) buildCasterFoot(`${prefix}_foot_max`, host, xMax);
    }

    const centerGroup = makeGroup('divider_center_assembly');
    animGroup.add(centerGroup);
    buildScreenPanel('panel_center', centerGroup, -L.panelW * 0.5, L.panelW * 0.5, true, true);

    const headerW = Math.min(L.panelW * 0.74, 0.48 * S);
    const headerBox = markNamedPart(makeMesh('center_header_housing', bakeConvexEdgeHighlight(makeRoundedBox(headerW, 0.095 * S, 0.046 * S, 0.012 * S, 2, smoothVal)), matFrame));
    headerBox.position.set(0, L.railTopY + 0.052 * S, 0);
    centerGroup.add(headerBox);

    const ledStrip = markNamedPart(makeMesh('center_privacy_led', makeRoundedBox(headerW * 0.72, 0.014 * S, 0.052 * S, 0.005 * S, 1, 2.5), matGlow, false));
    ledStrip.position.set(0, L.railTopY + 0.098 * S, 0);
    centerGroup.add(ledStrip);

    mountSurfaceDecal('center_header_plaque_front', headerBox, headerDecalMat, [headerW * 0.86, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 });
    mountSurfaceDecal('center_header_plaque_back', headerBox, headerDecalMat, [headerW * 0.86, 0.068 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const wingPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, 0, 0], {
            role: 'folding_wing', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: [-115, 115] }, defaultOpenRatio: openAmount
        }));
        const wingOff = makeOffsetGroup(wingPivot, `wing_${tag}_fold_offset`, {
            rot: [0, -sgn * L.foldRad, 0]
        });

        const xInner = sgn * L.hingeGap;
        const xOuter = sgn * (L.hingeGap + L.panelW);
        buildScreenPanel(`panel_wing_${tag}`, wingOff, Math.min(xInner, xOuter), Math.max(xInner, xOuter), sgn < 0, sgn > 0);

        for (const [idx, hy] of [L.hingeLowY, L.hingeHighY].entries()) {
            const centerEar = makeMesh(`hinge_center_${tag}_${idx}`, makeRoundedBox(L.hingeGap + 0.018 * S, 0.044 * S, 0.028 * S, 0.006 * S, 1, 2.5), matMetal);
            centerEar.position.set(sgn * (L.panelW * 0.5 + L.hingeGap * 0.5), hy, 0);
            centerGroup.add(centerEar);

            const hingePin = makeMesh(`hinge_pin_${tag}_${idx}`, hingePinGeo, matTrim);
            hingePin.position.set(0, hy, 0);
            const wingEar = makeMesh(`hinge_wing_${tag}_${idx}`, makeRoundedBox(L.hingeGap + 0.018 * S, 0.044 * S, 0.028 * S, 0.006 * S, 1, 2.5), matMetal);
            wingEar.position.set(sgn * L.hingeGap * 0.5, hy, 0);
            wingOff.add(hingePin, wingEar);
        }

        addSocket(`slot_${sgn > 0 ? 1 : 2}`, wingOff, [sgn * (L.hingeGap + L.panelW * 0.5), L.screenH * 0.65, L.rTube + 0.016 * S], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
        addAutoCollider(wingOff, { name: `col_divider_wing_${tag}`, type: 'box', parentNode: wingOff, layer: 'prop' });
    }

    if (hasMedicalCaddy) {
        const caddyY = 1.12 * S;
        const caddyW = Math.min(L.panelW * 0.66, 0.42 * S);
        const caddyBox = markNamedPart(makeMesh('medical_chart_caddy', makeRecessedPanel(caddyW, 0.16 * S, 0.095 * S, 0.016 * S, 0.072 * S, 0.007 * S, { upAxis: '+y' }), matCaddy));
        caddyBox.position.set(0, caddyY, 0.068 * S);
        centerGroup.add(caddyBox);

        for (const sx of [-1, 1]) {
            const bracket = makeMesh(`caddy_hook_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.08 * S, 0.055 * S, 0.006 * S, 1, 2.5), matMetal);
            bracket.position.set(sx * caddyW * 0.34, caddyY + 0.045 * S, 0.022 * S);
            centerGroup.add(bracket);
        }

        const clipBoard = markNamedPart(makeMesh('patient_clipboard', makeRoundedBox(0.18 * S, 0.24 * S, 0.014 * S, 0.005 * S, 1, 2.5), matTrim));
        clipBoard.position.set(-caddyW * 0.22, caddyY + 0.11 * S, 0.072 * S);
        clipBoard.rotation.set(-0.08, 0, 0.04);
        const boardClip = makeMesh('patient_clipboard_clip', makeRoundedBox(0.068 * S, 0.024 * S, 0.022 * S, 0.004 * S, 1, 2.5), matMetal);
        boardClip.position.set(-caddyW * 0.22, caddyY + 0.22 * S, 0.068 * S);
        centerGroup.add(clipBoard, boardClip);
        mountSurfaceDecal('patient_chart_sheet', clipBoard, chartDecalMat, [0.15 * S, 0.20 * S], { face: '+z', surfaceOffset: 0.0045 });

        const rBottle = 0.032 * S;
        const bottleGeo = makeLatheProfile([
            [0, 0], [rBottle, 0], [rBottle, 0.11 * S],
            [rBottle * 0.42, 0.135 * S], [rBottle * 0.42, 0.16 * S], [0, 0.16 * S]
        ], 12);
        const bottle = makeMesh('sanitizer_bottle', bottleGeo, matGlass);
        bottle.position.set(caddyW * 0.26, caddyY - 0.045 * S, 0.072 * S);
        const nozzle = makeMesh('sanitizer_pump', makeRoundedBox(0.018 * S, 0.022 * S, 0.048 * S, 0.005 * S, 1, 2.5), matFrame);
        nozzle.position.set(caddyW * 0.26, caddyY + 0.125 * S, 0.084 * S);
        centerGroup.add(bottle, nozzle);
        bottleGeo.dispose();

        const rearPouch = markNamedPart(makeMesh('rear_wipe_dispenser', makeRecessedPanel(caddyW * 0.78, 0.13 * S, 0.075 * S, 0.014 * S, 0.055 * S, 0.006 * S, { upAxis: '+y' }), matCaddy));
        rearPouch.position.set(0, caddyY - 0.08 * S, -0.056 * S);
        centerGroup.add(rearPouch);
    }

    stileGeo.dispose(); wheelGeo.dispose(); hubGeo.dispose(); hingePinGeo.dispose();

    addSocket('top_stack', animGroup, [0, L.railTopY + 0.105 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('wall_mount', animGroup, [0, L.screenH * 0.68, L.rTube + 0.016 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(centerGroup, { name: 'col_divider_center', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}