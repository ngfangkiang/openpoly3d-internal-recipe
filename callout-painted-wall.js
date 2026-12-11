// Asset: callout_painted_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked Painted Callout Wall

export const meta = {
    id: 'callout_painted_wall',
    name: 'Callout Painted Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wayfinding_signage'],
    sceneTags: ['wall', 'modular', 'painted', 'callout', 'tactical', 'urban', 'industrial', 'signage'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_amber', options: ['tactical_amber', 'urban_cobalt', 'hazard_crimson', 'concrete_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        calloutCode: { type: 'select', group: 'style', default: 'site_a', options: ['site_a', 'site_b', 'mid_lane', 'sector_04'] },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasOverheadLight: { type: 'boolean', group: 'structure', default: true },
        hasBumperRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Site A Tactical Wall',
            values: { colorway: 'tactical_amber', accentColor: '', calloutCode: 'site_a', wallHeight: 3.0, hasOverheadLight: true, hasBumperRail: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Sector Wall',
            values: { colorway: 'concrete_olive', accentColor: '', calloutCode: 'sector_04', wallHeight: 2.6, hasOverheadLight: false, hasBumperRail: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Site B Arena Wall',
            values: { colorway: 'urban_cobalt', accentColor: '', calloutCode: 'site_b', wallHeight: 3.4, hasOverheadLight: true, hasBumperRail: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Night Callout Wall',
            values: { colorway: 'tactical_amber', accentColor: '#FF9E2C', calloutCode: 'site_a', wallHeight: 3.0, hasOverheadLight: true, hasBumperRail: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Crimson Mid-Lane Guard',
            values: { colorway: 'hazard_crimson', accentColor: '#FF4B4B', calloutCode: 'mid_lane', wallHeight: 3.2, hasOverheadLight: false, hasBumperRail: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_corner_pillar', 'tactical_concrete_barrier', 'industrial_hazard_door', 'wall_mounted_floodlight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_amber', 'urban_cobalt', 'hazard_crimson', 'concrete_olive'], 'tactical_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const calloutCode = pick(options.calloutCode, ['site_a', 'site_b', 'mid_lane', 'sector_04'], 'site_a');
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasOverheadLight = options.hasOverheadLight !== undefined ? Boolean(options.hasOverheadLight) : true;
    const hasBumperRail = options.hasBumperRail !== undefined ? Boolean(options.hasBumperRail) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, calloutCode, wallHeight, hasOverheadLight, hasBumperRail, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_amber: { concrete: '#B8B4AA', dado: '#6E737B', paint: '#E09624', backing: '#F2EDE2', ink: '#252930', steel: '#A8B3BE', iron: '#383E47', glow: '#FFB13B' },
        urban_cobalt: { concrete: '#C4C9D0', dado: '#566170', paint: '#2E6BD6', backing: '#EEF3F9', ink: '#1E2530', steel: '#B2BEC9', iron: '#323A45', glow: '#38D6FF' },
        hazard_crimson: { concrete: '#BDB8B2', dado: '#5E5B5E', paint: '#C93B4B', backing: '#F5EFEA', ink: '#23242A', steel: '#AAB4BE', iron: '#343840', glow: '#FF5C6C' },
        concrete_olive: { concrete: '#AEB3A4', dado: '#5D6658', paint: '#4A7C59', backing: '#EFEFE4', ink: '#232A22', steel: '#9DA8A0', iron: '#353D36', glow: '#9AE66E' }
    };
    const CALLOUTS = {
        site_a: { glyph: 'A', label: 'SITE ALPHA', sub: 'ZONE 01 // ENTRY', arrow: '>>>' },
        site_b: { glyph: 'B', label: 'SITE BRAVO', sub: 'ZONE 02 // FLANK', arrow: '<<<' },
        mid_lane: { glyph: 'M', label: 'MID LANE', sub: 'CONNECTOR // 03', arrow: '>>>' },
        sector_04: { glyph: '04', label: 'SECTOR 04', sub: 'CARGO BAY // 2M', arrow: '>>>' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_amber;
    const callout = CALLOUTS[calloutCode] || CALLOUTS.site_a;
    const paintHex = resolveHex(accentColor, pal.paint);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: 0.56,
        corniceH: 0.22,
        frameW: 1.56,
        frameH: Math.min(1.42, wallHeight - 1.24),
        calloutCenterY: 0.56 + (wallHeight - 0.56 - 0.22) * 0.48,
        rPipe: 0.022,
        rBolt: 0.018,
        rArm: 0.016,
        rLamp: 0.092
    });

    const matConcrete = makeMat('mat_wall_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matDado = makeMat('mat_wall_dado', 'stone_mineral', {
        color: pal.dado, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matBacking = makeMat('mat_callout_backing', 'primary_surface', {
        color: pal.backing, roughness: 0.72, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matPaint = makeMat('mat_callout_paint', 'secondary_trim', {
        color: paintHex, roughness: 0.54, metalness: 0.05
    });
    const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_callout_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matCalloutDecal = makeCanvasDecal('mat_callout_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.backing;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = paintHex;
        ctx.fillRect(0, 0, w, h * 0.21);
        ctx.fillRect(0, h * 0.84, w, h * 0.16);

        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, w, h * 0.21);
        ctx.clip();
        ctx.fillStyle = pal.ink;
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 20, 0);
            ctx.lineTo(sx - 18, h * 0.21);
            ctx.lineTo(sx - 38, h * 0.21);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();

        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);

        ctx.fillStyle = paintHex;
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.52, h * 0.22, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.backing;
        ctx.font = '900 156px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(callout.glyph, w * 0.30, h * 0.53, w * 0.38);

        ctx.fillStyle = pal.ink;
        ctx.font = '900 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(callout.label, w * 0.55, h * 0.43, w * 0.39);

        ctx.fillStyle = paintHex;
        ctx.font = '900 56px sans-serif';
        ctx.fillText(callout.arrow, w * 0.55, h * 0.61, w * 0.38);

        ctx.fillStyle = pal.backing;
        ctx.font = '700 32px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(callout.sub, w * 0.50, h * 0.92, w * 0.86);
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.02, transparent: false });

    const matRearDecal = makeCanvasDecal('mat_rear_service_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = paintHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = paintHex;
        ctx.fillRect(10, 10, w - 20, h * 0.36);
        ctx.fillStyle = '#1E2228';
        ctx.font = '900 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SERVICE 240V', w * 0.5, h * 0.28, w * 0.86);
        ctx.fillStyle = '#E8EDF2';
        ctx.font = '700 34px monospace';
        ctx.fillText(`MOD-2M // ${callout.glyph}`, w * 0.5, h * 0.68, w * 0.86);
    }, { width: 256, height: 160, roughness: 0.56, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_amber;
        const pHex = rHex(applied.accentColor, p.paint);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wall_concrete) matByName.mat_wall_concrete.color.set(p.concrete);
        if (matByName.mat_wall_dado) matByName.mat_wall_dado.color.set(p.dado);
        if (matByName.mat_callout_backing) matByName.mat_callout_backing.color.set(p.backing);
        if (matByName.mat_callout_paint) matByName.mat_callout_paint.color.set(pHex);
        if (matByName.mat_callout_glow) {
            matByName.mat_callout_glow.color.set(gHex);
            setDayEmissive(matByName.mat_callout_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_callout_glow, gHex, 1.50);
        }
    });

    const coreH = L.wallH - L.dadoH - L.corniceH;
    const smooth = roleProfile.smoothness || 2.4;

    const dadoBase = markNamedPart(makeMesh('wall_dado_base', makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.032, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matDado));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const wallCore = markNamedPart(makeMesh('wall_core_main', makeRoundedBox(L.wallW, coreH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matConcrete));
    wallCore.position.set(0, L.dadoH + coreH * 0.5, 0);
    animGroup.add(wallCore);

    const corniceTop = markNamedPart(makeMesh('wall_cornice_top', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.048, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matDado));
    corniceTop.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceTop);

    const dadoCap = makeMesh('wall_dado_cap_trim', bakeConvexEdgeHighlight(makeRoundedBox(1.984, 0.036, L.wallD + 0.056, 0.008, 1, 2.5)), matDado);
    dadoCap.position.set(0, L.dadoH + 0.018, 0);
    animGroup.add(dadoCap);

    const corniceDrip = makeMesh('wall_cornice_drip', bakeConvexEdgeHighlight(makeRoundedBox(1.984, 0.038, L.wallD + 0.026, 0.008, 1, 2.5)), matDado);
    corniceDrip.position.set(0, L.wallH - L.corniceH - 0.019, 0);
    animGroup.add(corniceDrip);

    const parapetCap = markNamedPart(makeMesh('wall_roof_parapet_cap', makeRoundedBox(1.96, 0.036, L.wallD - 0.02, 0.008, 1, 2.4), matConcrete));
    parapetCap.position.set(0, L.wallH + 0.010, 0);
    animGroup.add(parapetCap);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, coreH - 0.076, L.wallD + 0.028, 0.010, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matDado));
        pilaster.position.set(sgn * 0.895, L.dadoH + coreH * 0.5, 0);
        animGroup.add(pilaster);
    }
    pilasterGeo.dispose();

    const lugGeo = new THREE.TorusGeometry(0.038, 0.011, 6, 12, Math.PI);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lug = makeMesh(`top_lifting_lug_${tag}`, lugGeo, matSteel);
        lug.position.set(sgn * 0.64, L.wallH + 0.020, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const calloutFrame = markNamedPart(makeMesh(
        'callout_frame_outer',
        makeRecessedPanel(L.frameW, L.frameH, 0.044, 0.085, 0.024, 0.008, { face: '+z' }),
        matDado
    ));
    calloutFrame.position.set(0, L.calloutCenterY, L.wallD * 0.5 + 0.012);
    animGroup.add(calloutFrame);

    const faceW = L.frameW - 0.18;
    const faceH = L.frameH - 0.18;
    const calloutFace = markNamedPart(makeMesh('callout_face_panel', makeRoundedBox(faceW, faceH, 0.016, 0.004, 1, 2.4), matBacking));
    calloutFace.position.set(0, L.calloutCenterY, L.wallD * 0.5 + 0.014);
    animGroup.add(calloutFace);

    mountSurfaceDecal('callout_stencil_decal', calloutFace, matCalloutDecal, [faceW - 0.05, faceH - 0.05], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
    });

    const stripeGeo = makeRoundedBox(L.frameW - 0.04, 0.044, 0.018, 0.006, 1, 2.4);
    const stripeTop = markNamedPart(makeMesh('callout_stripe_top', stripeGeo, matPaint));
    stripeTop.position.set(0, L.calloutCenterY + L.frameH * 0.5 + 0.042, L.wallD * 0.5 + 0.005);
    const stripeBot = markNamedPart(makeMesh('callout_stripe_bot', stripeGeo, matPaint));
    stripeBot.position.set(0, L.calloutCenterY - L.frameH * 0.5 - 0.042, L.wallD * 0.5 + 0.005);
    animGroup.add(stripeTop, stripeBot);
    stripeGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltOffsets = [
        [-L.frameW * 0.5 + 0.042, L.frameH * 0.5 - 0.042],
        [L.frameW * 0.5 - 0.042, L.frameH * 0.5 - 0.042],
        [-L.frameW * 0.5 + 0.042, -L.frameH * 0.5 + 0.042],
        [L.frameW * 0.5 - 0.042, -L.frameH * 0.5 + 0.042]
    ];
    for (let i = 0; i < boltOffsets.length; i++) {
        const bolt = makeMesh(`callout_anchor_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(boltOffsets[i][0], L.calloutCenterY + boltOffsets[i][1], L.wallD * 0.5 + 0.036);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const kickplate = markNamedPart(makeMesh('dado_kickplate_front', makeRoundedBox(1.92, 0.14, 0.016, 0.004, 1, 2.4), matIron));
    kickplate.position.set(0, 0.072, L.wallD * 0.5 + 0.020);
    animGroup.add(kickplate);

    const rearRecessY = L.dadoH + coreH * 0.44;
    const rearRecess = markNamedPart(makeMesh(
        'rear_service_recess',
        makeRecessedPanel(0.68, 0.86, 0.044, 0.06, 0.024, 0.008, { face: '-z' }),
        matDado
    ));
    rearRecess.position.set(-0.34, rearRecessY, -L.wallD * 0.5 - 0.012);
    animGroup.add(rearRecess);

    const rearHatch = markNamedPart(makeMesh('rear_access_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.72, 0.018, 0.006, 1, 2.4)), matSteel));
    rearHatch.position.set(-0.34, rearRecessY, -L.wallD * 0.5 - 0.016);
    animGroup.add(rearHatch);

    const rearHandle = makeMesh('rear_hatch_handle', makeRoundedBox(0.036, 0.13, 0.038, 0.008, 1, 2.4), matIron);
    rearHandle.position.set(-0.15, rearRecessY - 0.06, -L.wallD * 0.5 - 0.036);
    animGroup.add(rearHandle);

    mountSurfaceDecal('rear_service_decal', rearHatch, matRearDecal, [0.36, 0.22], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.16], conformToSurface: false, parent: animGroup
    });

    const pipeVGeo = makeTaperedTube([[0.48, L.dadoH - 0.02, -L.wallD * 0.5 - 0.028], [0.48, L.wallH - L.corniceH + 0.02, -L.wallD * 0.5 - 0.028]], L.rPipe, 8, 8);
    const pipeV = markNamedPart(makeMesh('rear_conduit_pipe_v', pipeVGeo, matSteel));
    animGroup.add(pipeV);

    const pipeHGeo = makeTaperedTube([[0.48, rearRecessY + 0.26, -L.wallD * 0.5 - 0.028], [-0.02, rearRecessY + 0.26, -L.wallD * 0.5 - 0.028]], L.rPipe * 0.85, 6, 8);
    const pipeH = makeMesh('rear_conduit_pipe_h', pipeHGeo, matSteel);
    animGroup.add(pipeH);

    const clampGeo = makeRoundedBox(0.082, 0.042, 0.056, 0.008, 1, 2.5);
    const clampYs = [L.dadoH + 0.28, rearRecessY + 0.02, L.wallH - L.corniceH - 0.28];
    for (let i = 0; i < clampYs.length; i++) {
        const cl = makeMesh(`rear_pipe_clamp_${i + 1}`, clampGeo, matIron);
        cl.position.set(0.48, clampYs[i], -L.wallD * 0.5 - 0.018);
        animGroup.add(cl);
    }
    clampGeo.dispose();

    const rearJBox = markNamedPart(makeMesh('rear_junction_box', makeRoundedBox(0.16, 0.18, 0.072, 0.010, 1, 2.4), matIron));
    rearJBox.position.set(0.48, rearRecessY + 0.26, -L.wallD * 0.5 - 0.028);
    animGroup.add(rearJBox);

    if (hasOverheadLight) {
        const lightBarY = L.wallH - L.corniceH - 0.08;
        const jBox = markNamedPart(makeMesh('light_junction_box', makeRoundedBox(0.14, 0.12, 0.068, 0.010, 1, 2.4), matIron));
        jBox.position.set(0, lightBarY, L.wallD * 0.5 + 0.024);
        animGroup.add(jBox);

        const conduitDrop = makeMesh(
            'light_conduit_drop',
            makeTaperedTube([[0, lightBarY, L.wallD * 0.5 + 0.024], [0, L.wallH - 0.06, L.wallD * 0.5 + 0.024]], 0.016, 4, 8),
            matSteel
        );
        animGroup.add(conduitDrop);

        const hoodGeo = makeLatheProfile([
            [0, 0.095], [0.028, 0.095], [0.048, 0.072], [L.rLamp, 0.012], [L.rLamp + 0.006, 0.0], [0, 0.0]
        ], 12);
        const bulbGeo = new THREE.CylinderGeometry(0.056, 0.064, 0.022, 10);
        const lensGeo = new THREE.CylinderGeometry(0.082, 0.086, 0.010, 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const xPos = sgn * 0.44;
            const armGeo = makeTaperedTube([
                [0, lightBarY, L.wallD * 0.5 + 0.022],
                [xPos * 0.62, lightBarY + 0.03, L.wallD * 0.5 + 0.14],
                [xPos, lightBarY + 0.04, L.wallD * 0.5 + 0.28],
                [xPos, lightBarY - 0.05, L.wallD * 0.5 + 0.34]
            ], L.rArm, 10, 8);
            const arm = markNamedPart(makeMesh(`light_arm_${tag}`, armGeo, matSteel));
            animGroup.add(arm);

            const hood = markNamedPart(makeMesh(`light_hood_${tag}`, hoodGeo, matIron));
            hood.position.set(xPos, lightBarY - 0.12, L.wallD * 0.5 + 0.34);
            hood.rotation.x = -0.26;
            animGroup.add(hood);

            const bulb = markNamedPart(makeMesh(`light_bulb_${tag}`, bulbGeo, matGlow, false));
            bulb.position.set(xPos, lightBarY - 0.118, L.wallD * 0.5 + 0.335);
            bulb.rotation.x = -0.26;
            animGroup.add(bulb);

            const lens = makeMesh(`light_lens_${tag}`, lensGeo, matGlass, false);
            lens.position.set(xPos, lightBarY - 0.132, L.wallD * 0.5 + 0.340);
            lens.rotation.x = -0.26;
            animGroup.add(lens);
        }
        hoodGeo.dispose();
        bulbGeo.dispose();
        lensGeo.dispose();
    }

    if (hasBumperRail) {
        const railY = L.dadoH * 0.56;
        const railZ = L.wallD * 0.5 + 0.082;
        const railBar = markNamedPart(makeMesh('bumper_rail_bar', bakeConvexEdgeHighlight(makeRoundedBox(1.76, 0.095, 0.058, 0.014, 2, 2.5)), matIron));
        railBar.position.set(0, railY, railZ);
        animGroup.add(railBar);

        const railStripe = makeMesh('bumper_hazard_strip', makeRoundedBox(1.12, 0.042, 0.014, 0.004, 1, 2.4), matPaint);
        railStripe.position.set(0, railY, railZ + 0.028);
        animGroup.add(railStripe);

        const bracketGeo = makeRoundedBox(0.088, 0.13, 0.095, 0.010, 1, 2.5);
        for (const [bTag, bx] of [['l', -0.68], ['c', 0], ['r', 0.68]]) {
            const brk = makeMesh(`bumper_bracket_${bTag}`, bracketGeo, matSteel);
            brk.position.set(bx, railY, L.wallD * 0.5 + 0.036);
            animGroup.add(brk);
        }
        bracketGeo.dispose();

        const capGeo = makeRoundedBox(0.042, 0.105, 0.068, 0.010, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cap = makeMesh(`bumper_endcap_${tag}`, capGeo, matPaint);
            cap.position.set(sgn * 0.89, railY, railZ);
            animGroup.add(cap);
        }
        capGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.calloutCenterY, L.wallD * 0.5 + 0.036], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}