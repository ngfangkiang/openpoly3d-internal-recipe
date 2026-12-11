// Asset: studio_monopod_camera | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Rig: hinge_mechanism (prismatic column + pan/tilt fluid head + articulating flip LCD)
// Views: 3-stage carbon monopod, multi-tier cinema lens, rear EVF/bay, optional mic & LED rig

export const meta = {
    id: 'studio_monopod_camera',
    name: 'Studio Monopod Camera',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['studio_camera_rig', 'telescopic_monopod', 'articulating_monitor', 'pan_tilt_head'],
    sceneTags: ['camera', 'monopod', 'creator_studio', 'cinema', 'photography', 'vlogging', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cinema', options: ['obsidian_cinema', 'titanium_pro', 'retro_silver'] },
        columnHeight: { type: 'number', group: 'proportion', default: 1.42, min: 1.15, max: 1.65, step: 0.05 },
        lensStyle: { type: 'select', group: 'structure', default: 'cinema_tele', options: ['compact_prime', 'cinema_tele'] },
        hasCreatorRig: { type: 'boolean', group: 'structure', default: true },
        screenOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Cinema Rig',
            values: { colorway: 'obsidian_cinema', columnHeight: 1.42, lensStyle: 'cinema_tele', hasCreatorRig: true, screenOpen: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Travel Prime',
            values: { colorway: 'retro_silver', columnHeight: 1.15, lensStyle: 'compact_prime', hasCreatorRig: false, screenOpen: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Tall Titanium Broadcast',
            values: { colorway: 'titanium_pro', columnHeight: 1.65, lensStyle: 'cinema_tele', hasCreatorRig: true, screenOpen: 0.85, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Studio Live',
            values: { colorway: 'obsidian_cinema', columnHeight: 1.45, lensStyle: 'cinema_tele', hasCreatorRig: true, screenOpen: 0.65, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Retro Vlog Prime',
            values: { colorway: 'retro_silver', columnHeight: 1.32, lensStyle: 'compact_prime', hasCreatorRig: true, screenOpen: 1.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['creator_ring_light_stand', 'studio_boom_microphone', 'creator_editing_desk', 'softbox_key_light'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cinema', 'titanium_pro', 'retro_silver'], 'obsidian_cinema');
    const columnHeight = clamp(options.columnHeight, 1.15, 1.65, 1.42);
    const lensStyle = pick(options.lensStyle, ['compact_prime', 'cinema_tele'], 'cinema_tele');
    const hasCreatorRig = options.hasCreatorRig !== undefined ? Boolean(options.hasCreatorRig) : true;
    const screenOpen = clamp(options.screenOpen, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, columnHeight, lensStyle, hasCreatorRig, screenOpen, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cinema: {
            body: '#2C323B', topPlate: '#3A424E', carbon: '#252A32', metal: '#B8C4D0',
            accent: '#D93B48', rubber: '#1F2329', glass: '#7CCBF0', tally: '#FF3B4E', led: '#FFF1D6'
        },
        titanium_pro: {
            body: '#4B5563', topPlate: '#8E99A8', carbon: '#2E343E', metal: '#D4DCE6',
            accent: '#E09F3E', rubber: '#232830', glass: '#8FD3F4', tally: '#00E5FF', led: '#E6F7FF'
        },
        retro_silver: {
            body: '#32363E', topPlate: '#C9D2DC', carbon: '#383E48', metal: '#DCE4EC',
            accent: '#C93B4B', rubber: '#3A2E28', glass: '#88CFF2', tally: '#FF9E2C', led: '#FFE9C2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cinema;

    const totalStandH = (columnHeight - 0.24) * S;
    const lowerLen = totalStandH * 0.56;
    const upperLen = totalStandH * 0.44;
    const isTele = lensStyle === 'cinema_tele';

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.55,
        hubY: 0.052 * S,
        footSpan: 0.22 * S,
        footPadH: 0.022 * S,
        lowerLen,
        upperLen,
        extStroke: 0.24 * S,
        overlapY: 0.14 * S,
        rColLow: 0.025 * S,
        rColUp: 0.019 * S,
        rGrip: 0.031 * S,
        rHead: 0.042 * S,
        headDrumH: 0.046 * S,
        tiltY: 0.082 * S,
        qrW: 0.108 * S,
        qrH: 0.024 * S,
        qrD: 0.088 * S,
        camW: 0.245 * S,
        camH: 0.165 * S,
        camD: 0.132 * S,
        evfW: 0.102 * S,
        evfH: 0.056 * S,
        evfD: 0.105 * S,
        rLensBase: 0.058 * S,
        lensLen: (isTele ? 0.205 : 0.095) * S,
        lcdW: 0.132 * S,
        lcdH: 0.088 * S,
        lcdThick: 0.014 * S,
        flipRad: -screenOpen * (162 * Math.PI / 180)
    });

    const matBody = makeMat('mat_cam_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.32, hdrMetalness: 0.65, weathering: 'subtle'
    });
    const matTopPlate = makeMat('mat_cam_top_plate', 'secondary_trim', {
        color: pal.topPlate, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.84
    });
    const matCarbon = makeMat('mat_monopod_carbon', 'primary_surface', {
        color: pal.carbon, roughness: 0.52, metalness: 0.16, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_cam_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.72
    });
    const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matKnurl = makeMat('mat_cam_knurl', 'secondary_trim', {
        color: pal.rubber, roughness: 0.78, metalness: 0.08, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.42,
        depthWrite: false, side: THREE.FrontSide
    });
    const matOpticCore = makeMat('mat_optic_core', 'metal_hardware', {
        color: '#121B28', roughness: 0.12, metalness: 0.48, hdrMetalness: 0.78
    });
    const matTally = makeMat('mat_cam_tally', 'emissive_core', {
        color: pal.tally, roughness: 0.14, metalness: 0.05,
        emissive: pal.tally, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: pal.tally, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.tally, nightEmissiveIntensity: 1.65
    });
    const matLedPanel = makeMat('mat_led_panel', 'emissive_core', {
        color: pal.led, roughness: 0.18, metalness: 0.04,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.45
    });

    const matLcdHud = makeCanvasDecal('mat_cam_lcd_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0B131E';
        ctx.fillRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#16283D');
        grad.addColorStop(0.55, '#1D3B54');
        grad.addColorStop(1, '#102130');
        ctx.fillStyle = grad;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 2;
        for (let i = 1; i <= 2; i++) {
            ctx.beginPath(); ctx.moveTo((w * i) / 3, 14); ctx.lineTo((w * i) / 3, h - 14); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(14, (h * i) / 3); ctx.lineTo(w - 14, (h * i) / 3); ctx.stroke();
        }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        ctx.strokeRect(w * 0.38, h * 0.34, w * 0.24, h * 0.30);
        ctx.fillStyle = '#FF3B4E';
        ctx.beginPath(); ctx.arc(34, 34, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('REC 00:14:28', 52, 42, w * 0.45);
        ctx.fillStyle = '#A8D8FF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('4K 60P  RAW', w * 0.62, 42, w * 0.34);
        ctx.fillStyle = 'rgba(8,14,22,0.78)';
        ctx.fillRect(12, h - 54, w - 24, 42);
        ctx.fillStyle = '#EEF6FF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('1/125   F2.8   ISO 400', 24, h - 26, w * 0.62);
        for (let b = 0; b < 8; b++) {
            ctx.fillStyle = b < 5 ? '#35D07F' : (b < 7 ? '#FFB830' : '#FF4757');
            ctx.fillRect(w - 145 + b * 15, h - 40, 10, 18);
        }
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#3C7AA8', emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: '#3C7AA8', dayEmissiveIntensity: 0.25,
        nightEmissive: '#58A8E0', nightEmissiveIntensity: 0.95
    });

    const matTopOled = makeCanvasDecal('mat_cam_top_oled', (ctx, w, h) => {
        ctx.fillStyle = '#0A0F16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#385068';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#7CE8FF';
        ctx.font = 'bold 44px monospace';
        ctx.fillText('F2.8  1/125', 20, 62, w - 40);
        ctx.fillStyle = '#D8ECFF';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('ISO 400  [94%]', 20, 118, w - 40);
    }, {
        width: 256, height: 160, transparent: false, roughness: 0.16, metalness: 0.06,
        emissive: '#3CA4D8', emissiveIntensity: nightMode ? 0.90 : 0.20,
        dayEmissive: '#3CA4D8', dayEmissiveIntensity: 0.20,
        nightEmissive: '#5CC4F8', nightEmissiveIntensity: 0.90
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cinema;
        if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
        if (matByName.mat_cam_top_plate) matByName.mat_cam_top_plate.color.set(p.topPlate);
        if (matByName.mat_monopod_carbon) matByName.mat_monopod_carbon.color.set(p.carbon);
        if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
        if (matByName.mat_cam_accent) matByName.mat_cam_accent.color.set(p.accent);
        if (matByName.mat_cam_rubber) matByName.mat_cam_rubber.color.set(p.rubber);
        if (matByName.mat_cam_tally) {
            matByName.mat_cam_tally.color.set(p.tally);
            setDayEmissive(matByName.mat_cam_tally, p.tally, 0.35);
            setNightEmissive(matByName.mat_cam_tally, p.tally, 1.65);
        }
        if (matByName.mat_led_panel) {
            matByName.mat_led_panel.color.set(p.led);
            setDayEmissive(matByName.mat_led_panel, p.led, 0.22);
            setNightEmissive(matByName.mat_led_panel, p.led, 1.45);
        }
        if (matByName.mat_cam_lcd_hud) {
            setDayEmissive(matByName.mat_cam_lcd_hud, '#3C7AA8', 0.25);
            setNightEmissive(matByName.mat_cam_lcd_hud, '#58A8E0', 0.95);
        }
        if (matByName.mat_cam_top_oled) {
            setDayEmissive(matByName.mat_cam_top_oled, '#3CA4D8', 0.20);
            setNightEmissive(matByName.mat_cam_top_oled, '#5CC4F8', 0.90);
        }
    });

    // 1. Stabilizing 3-Foot Monopod Base
    const hubGeo = makeLatheProfile([
        [0, 0.016 * S], [0.036 * S, 0.016 * S], [0.046 * S, 0.034 * S],
        [0.044 * S, 0.068 * S], [0.034 * S, 0.095 * S], [0, 0.095 * S]
    ], 14);
    const baseHub = markNamedPart(makeMesh('monopod_base_hub', hubGeo, matTopPlate));
    animGroup.add(baseHub);
    hubGeo.dispose();

    const baseBallCollarGeo = makeLatheProfile([
        [0, 0.088 * S], [0.038 * S, 0.088 * S], [0.038 * S, 0.125 * S], [0, 0.125 * S]
    ], 12);
    const baseCollar = makeMesh('monopod_base_lock_collar', baseBallCollarGeo, matKnurl);
    animGroup.add(baseCollar);
    baseBallCollarGeo.dispose();

    const footAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
    const footPadGeo = makeRoundedBox(0.052 * S, L.footPadH, 0.064 * S, 0.008 * S, 2, L.smooth);
    const knuckleGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.034 * S, 0.006 * S, 1, L.smooth);
    for (let i = 0; i < 3; i++) {
        const ang = footAngles[i];
        const fx = Math.cos(ang) * L.footSpan;
        const fz = Math.sin(ang) * L.footSpan;
        const pad = markNamedPart(makeMesh(`monopod_foot_pad_${i + 1}`, footPadGeo, matRubber));
        pad.position.set(fx, L.footPadH * 0.5, fz);
        pad.rotation.y = Math.atan2(fx, fz);
        const knuckle = makeMesh(`monopod_foot_knuckle_${i + 1}`, knuckleGeo, matMetal);
        knuckle.position.set(Math.cos(ang) * 0.040 * S, L.hubY, Math.sin(ang) * 0.040 * S);
        knuckle.rotation.y = Math.atan2(fx, fz);
        animGroup.add(pad, knuckle);
        makeStrutBetween(
            `monopod_foot_leg_${i + 1}`,
            [Math.cos(ang) * 0.032 * S, L.hubY, Math.sin(ang) * 0.032 * S],
            [fx, L.footPadH * 0.65, fz],
            [0.014 * S, 0.011 * S],
            matBody,
            { parent: animGroup, embed: 0.012 * S }
        );
    }
    footPadGeo.dispose();
    knuckleGeo.dispose();

    // 2. Lower Carbon Monopod Column, Grip Sleeve & Stage Clamps
    const lowTubeGeo = makeLatheProfile([
        [0, 0.08 * S], [L.rColLow, 0.08 * S], [L.rColLow, L.lowerLen], [0, L.lowerLen]
    ], 14);
    const lowerColumn = markNamedPart(makeMesh('monopod_lower_column', lowTubeGeo, matCarbon));
    animGroup.add(lowerColumn);
    lowTubeGeo.dispose();

    const gripBotY = L.lowerLen * 0.52;
    const gripTopY = L.lowerLen * 0.88;
    const gripGeo = makeLatheProfile([
        [0, gripBotY], [L.rGrip, gripBotY + 0.012 * S], [L.rGrip, gripTopY - 0.012 * S], [0, gripTopY]
    ], 14);
    const gripSleeve = markNamedPart(makeMesh('monopod_foam_grip', gripGeo, matRubber));
    animGroup.add(gripSleeve);
    gripGeo.dispose();

    const ringGeo = makeLatheProfile([
        [0, 0], [L.rGrip + 0.003 * S, 0], [L.rGrip + 0.003 * S, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const ringBot = makeMesh('monopod_grip_ring_bot', ringGeo, matAccent);
    ringBot.position.y = gripBotY - 0.006 * S;
    const ringTop = makeMesh('monopod_grip_ring_top', ringGeo, matAccent);
    ringTop.position.y = gripTopY - 0.008 * S;
    animGroup.add(ringBot, ringTop);
    ringGeo.dispose();

    const clampCollar = markNamedPart(makeMesh(
        'monopod_stage_clamp',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.068 * S, 0.012 * S, 2, L.smooth)),
        matTopPlate
    ));
    clampCollar.position.set(0, L.lowerLen - 0.012 * S, 0);
    const clampLever = makeMesh(
        'monopod_stage_flip_lever',
        bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, 0.036 * S, 0.006 * S, 1, L.smooth)),
        matAccent
    );
    clampLever.position.set(0.038 * S, L.lowerLen - 0.012 * S, 0.012 * S);
    animGroup.add(clampCollar, clampLever);

    const strapGeo = makeTaperedTube([
        [0, gripTopY + 0.008 * S, -L.rColLow],
        [-0.042 * S, gripTopY - 0.032 * S, -0.055 * S],
        [-0.058 * S, gripTopY - 0.115 * S, -0.048 * S],
        [-0.022 * S, gripTopY - 0.142 * S, -0.024 * S],
        [0, gripTopY - 0.012 * S, -L.rColLow]
    ], 0.0055 * S, 16, 6, { profile: 'strap', aspect: 2.2, widthHint: [0, 0, 1] });
    const wristStrap = makeMesh('monopod_wrist_strap', strapGeo, matRubber);
    animGroup.add(wristStrap);
    strapGeo.dispose();

    // 3. Prismatic Telescopic Upper Column (column_slide_pivot)
    const colSlidePivot = markNamedPart(mountPivotAtLocal('column_slide_pivot', animGroup, [0, L.lowerLen, 0], {
        role: 'prismatic_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.extStroke] }, defaultOpenRatio: 0.0
    }));
    const colSlideOff = makeOffsetGroup(colSlidePivot, 'column_slide_offset', { pos: [0, 0, 0] });

    const upTubeGeo = makeLatheProfile([
        [0, -L.overlapY], [L.rColUp, -L.overlapY], [L.rColUp, L.upperLen], [0, L.upperLen]
    ], 14);
    const upperColumn = markNamedPart(makeMesh('monopod_upper_column', upTubeGeo, matCarbon));
    colSlideOff.add(upperColumn);
    upTubeGeo.dispose();

    const midClamp = makeMesh(
        'monopod_mid_lock_ring',
        makeRoundedBox(0.054 * S, 0.040 * S, 0.054 * S, 0.010 * S, 2, L.smooth),
        matBody
    );
    midClamp.position.set(0, L.upperLen * 0.48, 0);
    const spiderGeo = makeLatheProfile([
        [0, L.upperLen - 0.028 * S], [0.026 * S, L.upperLen - 0.028 * S],
        [0.044 * S, L.upperLen - 0.008 * S], [0.044 * S, L.upperLen + 0.008 * S], [0, L.upperLen + 0.008 * S]
    ], 14);
    const spiderPlate = markNamedPart(makeMesh('monopod_spider_plate', spiderGeo, matMetal));
    colSlideOff.add(midClamp, spiderPlate);
    spiderGeo.dispose();

    // 4. Fluid Video Pan-Tilt Head (camera_pan_pivot -> camera_tilt_pivot)
    const panPivot = markNamedPart(mountPivotAtLocal('camera_pan_pivot', colSlideOff, [0, L.upperLen, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const panDrumGeo = makeLatheProfile([
        [0, 0], [L.rHead, 0], [L.rHead, L.headDrumH], [L.rHead * 0.90, L.headDrumH + 0.008 * S], [0, L.headDrumH + 0.008 * S]
    ], 16);
    const panDrum = markNamedPart(makeMesh('fluid_head_pan_drum', panDrumGeo, matBody));
    panPivot.add(panDrum);
    panDrumGeo.dispose();

    const panScaleGeo = makeLatheProfile([
        [0, 0.006 * S], [L.rHead + 0.0025 * S, 0.006 * S], [L.rHead + 0.0025 * S, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const panScaleRing = makeMesh('fluid_head_pan_scale', panScaleGeo, matMetal);
    panPivot.add(panScaleRing);
    panScaleGeo.dispose();

    const panKnobGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.016 * S, 0.026 * S], [0, 0.026 * S]
    ], 10);
    const panLockKnob = makeMesh('fluid_head_pan_knob', panKnobGeo, matKnurl);
    panLockKnob.rotation.z = Math.PI * 0.5;
    panLockKnob.position.set(-L.rHead + 0.005 * S, L.headDrumH * 0.52, 0.010 * S);
    panPivot.add(panLockKnob);
    panKnobGeo.dispose();

    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(
            `fluid_head_cheek_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.060 * S, 0.068 * S, 0.006 * S, 2, L.smooth)),
            matTopPlate
        );
        cheek.position.set(sgn * 0.036 * S, L.headDrumH + 0.024 * S, 0);
        panPivot.add(cheek);
    }

    const tiltPivot = markNamedPart(mountPivotAtLocal('camera_tilt_pivot', panPivot, [0, L.tiltY, 0], {
        role: 'hinge_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 65] }
    }));
    const tiltOff = makeOffsetGroup(tiltPivot, 'camera_tilt_offset', { rot: [0, 0, 0] });

    const tiltDrumGeo = makeLatheProfile([
        [0, -0.044 * S], [0.028 * S, -0.044 * S], [0.028 * S, 0.044 * S], [0, 0.044 * S]
    ], 14);
    const tiltDrum = makeMesh('fluid_head_tilt_drum', tiltDrumGeo, matBody);
    tiltDrum.rotation.z = Math.PI * 0.5;
    tiltOff.add(tiltDrum);
    tiltDrumGeo.dispose();

    // Fluid Pan Handle Arm (rear-right signature silhouette)
    const handleRoot = [-0.046 * S, 0.004 * S, -0.010 * S];
    const handleElbow = [-0.072 * S, -0.022 * S, -0.105 * S];
    const handleTip = [-0.088 * S, -0.092 * S, -0.225 * S];
    makeStrutBetween('fluid_pan_bar_arm', handleRoot, handleElbow, 0.0085 * S, matMetal, { parent: tiltOff, embed: 0.012 * S });
    makeStrutBetween('fluid_pan_bar_grip', handleElbow, handleTip, [0.013 * S, 0.015 * S], matKnurl, { parent: tiltOff, embed: 0.012 * S });
    const handleCap = makeMesh('fluid_pan_bar_cap', new THREE.SphereGeometry(0.015 * S, 10, 8), matAccent);
    handleCap.position.set(handleTip[0], handleTip[1], handleTip[2]);
    tiltOff.add(handleCap);

    // Quick-Release Arca Clamp & Plate
    const qrClamp = markNamedPart(makeMesh(
        'quick_release_clamp',
        bakeConvexEdgeHighlight(makeRoundedBox(L.qrW, L.qrH, L.qrD, 0.006 * S, 2, L.smooth)),
        matTopPlate
    ));
    qrClamp.position.set(0, 0.034 * S, 0);
    const qrKnob = makeMesh('quick_release_knob', makeRoundedBox(0.024 * S, 0.020 * S, 0.020 * S, 0.006 * S, 1, L.smooth), matAccent);
    qrKnob.position.set(L.qrW * 0.5 + 0.008 * S, 0.034 * S, 0.012 * S);
    const bubbleVial = makeMesh('spirit_level_vial', new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8), matTally, false);
    bubbleVial.position.set(-L.qrW * 0.36, 0.048 * S, -L.qrD * 0.36);
    tiltOff.add(qrClamp, qrKnob, bubbleVial);

    // 5. Hero Studio Camera Body
    const camBaseY = 0.042 * S;
    const camCenterY = camBaseY + L.camH * 0.5;
    const camBody = markNamedPart(makeMesh(
        'camera_main_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.camW, L.camH, L.camD, 0.018 * S, 3, L.smooth)),
        matBody
    ));
    camBody.position.set(0, camCenterY, 0);
    tiltOff.add(camBody);

    const topDeck = markNamedPart(makeMesh(
        'camera_top_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.camW - 0.014 * S, 0.024 * S, L.camD - 0.012 * S, 0.008 * S, 2, L.smooth)),
        matTopPlate
    ));
    topDeck.position.set(0, camBaseY + L.camH - 0.004 * S, 0);
    tiltOff.add(topDeck);

    // Ergonomic Right-Hand Grip (-X) + Shutter Button + Front Dial
    const handGrip = markNamedPart(makeMesh(
        'camera_ergo_grip',
        makeRoundedBox(0.064 * S, L.camH * 0.88, 0.088 * S, 0.022 * S, 3, 2.3),
        matRubber
    ));
    handGrip.position.set(-L.camW * 0.38, camCenterY - 0.004 * S, 0.044 * S);
    const shutterCollar = makeMesh('camera_shutter_collar', new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.012 * S, 10), matMetal);
    shutterCollar.position.set(-L.camW * 0.38, camBaseY + L.camH + 0.008 * S, 0.056 * S);
    const shutterBtn = makeMesh('camera_shutter_button', new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 10), matAccent);
    shutterBtn.position.set(-L.camW * 0.38, camBaseY + L.camH + 0.016 * S, 0.056 * S);
    const frontDial = makeMesh('camera_front_dial', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.012 * S, 10), matKnurl);
    frontDial.rotation.x = Math.PI * 0.5;
    frontDial.position.set(-L.camW * 0.38, camBaseY + L.camH * 0.78, 0.086 * S);
    tiltOff.add(handGrip, shutterCollar, shutterBtn, frontDial);

    // Top EVF Pentaprism Hump, Cold Shoe Rail, Mode Dials & Status OLED
    const evfTopY = camBaseY + L.camH + L.evfH;
    const evfHump = markNamedPart(makeMesh(
        'camera_evf_hump',
        bakeConvexEdgeHighlight(makeRoundedBox(L.evfW, L.evfH, L.evfD, 0.014 * S, 2, L.smooth, 0.86)),
        matTopPlate
    ));
    evfHump.position.set(0.006 * S, camBaseY + L.camH + L.evfH * 0.46, -0.006 * S);
    const coldShoe = markNamedPart(makeMesh(
        'camera_cold_shoe',
        makeRecessedPanel(0.042 * S, 0.014 * S, 0.044 * S, 0.007 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' }),
        matMetal
    ));
    coldShoe.position.set(0.006 * S, evfTopY + 0.003 * S, -0.004 * S);
    const tallyLed = markNamedPart(makeMesh(
        'camera_rec_tally',
        makeRoundedBox(0.036 * S, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.4),
        matTally,
        false
    ));
    tallyLed.position.set(0.006 * S, camBaseY + L.camH + L.evfH * 0.58, L.evfD * 0.45);
    tiltOff.add(evfHump, coldShoe, tallyLed);

    const dialGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.019 * S, 0.021 * S], [0, 0.021 * S]], 12);
    const modeDialL = makeMesh('camera_mode_dial_l', dialGeo, matKnurl);
    modeDialL.position.set(L.camW * 0.34, camBaseY + L.camH + 0.004 * S, -0.010 * S);
    const modeDialR = makeMesh('camera_mode_dial_r', dialGeo, matMetal);
    modeDialR.position.set(-L.camW * 0.24, camBaseY + L.camH + 0.004 * S, -0.026 * S);
    tiltOff.add(modeDialL, modeDialR);
    dialGeo.dispose();

    mountSurfaceDecal('camera_top_oled_decal', topDeck, matTopOled, [0.056 * S, 0.034 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-0.056 * S, -0.014 * S]
    });

    // 6. Multi-Tier Cinema / Prime Lens Assembly (+Z)
    const lensAxisY = camCenterY - 0.006 * S;
    const lensAxisX = 0.012 * S;
    const lensStartZ = L.camD * 0.5 - 0.010 * S;
    const lensGroup = markNamedPart(mountPivotAtLocal('lens_assembly', tiltOff, [lensAxisX, lensAxisY, lensStartZ], null));

    const mountRingGeo = makeLatheProfile([
        [0, 0], [L.rLensBase * 1.12, 0], [L.rLensBase * 1.12, 0.016 * S], [L.rLensBase * 1.04, 0.022 * S], [0, 0.022 * S]
    ], 18);
    const mountRing = makeMesh('lens_bayonet_ring', mountRingGeo, matMetal);
    mountRing.rotation.x = Math.PI * 0.5;
    lensGroup.add(mountRing);
    mountRingGeo.dispose();

    const barrelGeo = isTele
        ? makeLatheProfile([
            [0, 0.016 * S], [L.rLensBase, 0.016 * S], [L.rLensBase, 0.068 * S],
            [L.rLensBase * 1.09, 0.078 * S], [L.rLensBase * 1.09, L.lensLen - 0.030 * S],
            [L.rLensBase * 1.14, L.lensLen - 0.018 * S], [L.rLensBase * 1.14, L.lensLen],
            [L.rLensBase * 0.94, L.lensLen], [L.rLensBase * 0.88, L.lensLen - 0.024 * S], [0, L.lensLen - 0.024 * S]
        ], 20)
        : makeLatheProfile([
            [0, 0.016 * S], [L.rLensBase * 0.96, 0.016 * S], [L.rLensBase * 1.02, 0.036 * S],
            [L.rLensBase * 1.02, L.lensLen], [L.rLensBase * 0.86, L.lensLen],
            [L.rLensBase * 0.80, L.lensLen - 0.018 * S], [0, L.lensLen - 0.018 * S]
        ], 18);
    const lensBarrel = markNamedPart(makeMesh('lens_main_barrel', barrelGeo, matBody));
    lensBarrel.rotation.x = Math.PI * 0.5;
    lensGroup.add(lensBarrel);
    barrelGeo.dispose();

    const focusRingGeo = makeLatheProfile([
        [0, 0], [L.rLensBase * (isTele ? 1.125 : 1.055), 0],
        [L.rLensBase * (isTele ? 1.125 : 1.055), (isTele ? 0.056 : 0.032) * S],
        [0, (isTele ? 0.056 : 0.032) * S]
    ], 20);
    const focusRing = makeMesh('lens_focus_ring', focusRingGeo, matKnurl);
    focusRing.rotation.x = Math.PI * 0.5;
    focusRing.position.z = (isTele ? 0.095 : 0.038) * S;
    lensGroup.add(focusRing);
    focusRingGeo.dispose();

    const accentRingGeo = makeLatheProfile([
        [0, 0], [L.rLensBase * (isTele ? 1.15 : 1.045), 0],
        [L.rLensBase * (isTele ? 1.15 : 1.045), 0.010 * S], [0, 0.010 * S]
    ], 20);
    const lensAccentRing = makeMesh('lens_signature_ring', accentRingGeo, matAccent);
    lensAccentRing.rotation.x = Math.PI * 0.5;
    lensAccentRing.position.z = L.lensLen - 0.022 * S;
    lensGroup.add(lensAccentRing);
    accentRingGeo.dispose();

    const opticCore = makeMesh('lens_inner_iris', new THREE.CylinderGeometry(L.rLensBase * 0.82, L.rLensBase * 0.82, 0.008 * S, 18), matOpticCore);
    opticCore.rotation.x = Math.PI * 0.5;
    opticCore.position.z = L.lensLen - 0.022 * S;
    const frontGlass = markNamedPart(makeMesh('lens_front_glass', new THREE.SphereGeometry(L.rLensBase * 0.84, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.34), matGlass, false));
    frontGlass.rotation.x = Math.PI * 0.5;
    frontGlass.scale.set(1, 0.42, 1);
    frontGlass.position.z = L.lensLen - 0.016 * S;
    lensGroup.add(opticCore, frontGlass);

    if (isTele) {
        const hoodGeo = makeLatheProfile([
            [L.rLensBase * 1.10, 0], [L.rLensBase * 1.24, 0.056 * S],
            [L.rLensBase * 1.18, 0.056 * S], [L.rLensBase * 1.04, 0]
        ], 20);
        const lensHood = markNamedPart(makeMesh('lens_cinema_hood', hoodGeo, matRubber));
        lensHood.rotation.x = Math.PI * 0.5;
        lensHood.position.z = L.lensLen - 0.006 * S;
        lensGroup.add(lensHood);
        hoodGeo.dispose();
    }

    // 7. Rear EVF Eyecup, Control Cluster & Articulating Flip-Out LCD (lcd_pivot)
    const rearBay = makeMesh(
        'camera_rear_lcd_bay',
        makeRecessedPanel(L.lcdW + 0.016 * S, L.lcdH + 0.016 * S, 0.018 * S, 0.010 * S, 0.012 * S, 0.004 * S, { face: '-z' }),
        matBody
    );
    rearBay.position.set(0.026 * S, camCenterY - 0.010 * S, -L.camD * 0.5 - 0.002 * S);
    const evfCup = markNamedPart(makeMesh(
        'camera_evf_eyecup',
        makeRecessedPanel(0.056 * S, 0.044 * S, 0.028 * S, 0.011 * S, 0.018 * S, 0.006 * S, { face: '-z' }),
        matRubber
    ));
    evfCup.position.set(0.006 * S, camBaseY + L.camH + L.evfH * 0.38, -L.evfD * 0.5 - 0.008 * S);
    const rearThumbwheel = makeMesh('camera_rear_dpad', new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.010 * S, 12), matKnurl);
    rearThumbwheel.rotation.x = Math.PI * 0.5;
    rearThumbwheel.position.set(-L.camW * 0.33, camCenterY - 0.018 * S, -L.camD * 0.5 - 0.004 * S);
    const rearRecBtn = makeMesh('camera_rear_rec_btn', new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.010 * S, 10), matAccent);
    rearRecBtn.rotation.x = Math.PI * 0.5;
    rearRecBtn.position.set(-L.camW * 0.30, camCenterY + 0.042 * S, -L.camD * 0.5 - 0.004 * S);
    tiltOff.add(rearBay, evfCup, rearThumbwheel, rearRecBtn);

    const lcdHingeX = 0.026 * S + L.lcdW * 0.5 + 0.004 * S;
    const lcdPivot = markNamedPart(mountPivotAtLocal('lcd_pivot', tiltOff, [lcdHingeX, camCenterY - 0.010 * S, -L.camD * 0.5 - 0.008 * S], {
        role: 'hinge_screen', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-175, 0] }, defaultOpenRatio: screenOpen
    }));
    const lcdOff = makeOffsetGroup(lcdPivot, 'lcd_open_offset', { rot: [0, L.flipRad, 0] });

    const lcdHingeBarrel = makeMesh('lcd_hinge_barrel', new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.046 * S, 10), matMetal);
    const lcdFrame = markNamedPart(makeMesh(
        'camera_flip_lcd_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lcdW, L.lcdH, L.lcdThick, 0.006 * S, 2, L.smooth)),
        matTopPlate
    ));
    lcdFrame.position.set(-L.lcdW * 0.5 - 0.004 * S, 0, -L.lcdThick * 0.5);
    lcdOff.add(lcdHingeBarrel, lcdFrame);

    mountSurfaceDecal('camera_lcd_hud_decal', lcdFrame, matLcdHud, [L.lcdW * 0.88, L.lcdH * 0.82], {
        face: '-z', surfaceOffset: 0.0045
    });

    // 8. Optional Creator Studio Rig (Shotgun Mic + Coiled Cable + Side LED Fill Panel)
    if (hasCreatorRig) {
        const micMount = makeMesh('mic_shock_mount', makeRoundedBox(0.036 * S, 0.046 * S, 0.042 * S, 0.006 * S, 1, L.smooth), matBody);
        micMount.position.set(0.006 * S, evfTopY + 0.028 * S, -0.004 * S);
        const micY = evfTopY + 0.068 * S;
        const micBodyGeo = makeLatheProfile([
            [0, -0.072 * S], [0.016 * S, -0.072 * S], [0.016 * S, 0.045 * S], [0, 0.045 * S]
        ], 12);
        const micBarrel = markNamedPart(makeMesh('shotgun_mic_barrel', micBodyGeo, matMetal));
        micBarrel.rotation.x = Math.PI * 0.5;
        micBarrel.position.set(0.006 * S, micY, 0.010 * S);
        const windGeo = makeLatheProfile([
            [0, 0.036 * S], [0.025 * S, 0.044 * S], [0.025 * S, 0.118 * S], [0.016 * S, 0.132 * S], [0, 0.136 * S]
        ], 14);
        const micFoam = markNamedPart(makeMesh('shotgun_mic_windscreen', windGeo, matRubber));
        micFoam.rotation.x = Math.PI * 0.5;
        micFoam.position.set(0.006 * S, micY, 0.010 * S);
        tiltOff.add(micMount, micBarrel, micFoam);
        micBodyGeo.dispose();
        windGeo.dispose();

        const cableGeo = makeTaperedTube([
            [0.006 * S, micY, -0.060 * S],
            [0.065 * S, micY - 0.015 * S, -0.068 * S],
            [L.camW * 0.5 + 0.026 * S, camCenterY + 0.035 * S, -0.028 * S],
            [L.camW * 0.5 - 0.004 * S, camCenterY + 0.018 * S, 0.004 * S]
        ], 0.0042 * S, 16, 6);
        const micCable = makeMesh('shotgun_mic_cable', cableGeo, matAccent);
        tiltOff.add(micCable);
        cableGeo.dispose();

        const ledX = L.camW * 0.5 + 0.095 * S;
        const ledY = camBaseY + L.camH + 0.056 * S;
        makeStrutBetween('led_arm_lower', [L.camW * 0.48, camCenterY + 0.040 * S, 0.010 * S], [ledX, ledY - 0.052 * S, 0.018 * S], 0.008 * S, matMetal, { parent: tiltOff, embed: 0.012 * S });
        const ledHousing = markNamedPart(makeMesh(
            'creator_led_housing',
            makeRecessedPanel(0.112 * S, 0.082 * S, 0.030 * S, 0.011 * S, 0.012 * S, 0.005 * S, { face: '+z' }),
            matBody
        ));
        ledHousing.position.set(ledX, ledY, 0.022 * S);
        const ledDiffuser = markNamedPart(makeMesh(
            'creator_led_diffuser',
            makeRoundedBox(0.090 * S, 0.060 * S, 0.010 * S, 0.004 * S, 1, 2.4),
            matLedPanel,
            false
        ));
        ledDiffuser.position.set(ledX, ledY, 0.032 * S);
        const ledDial = makeMesh('creator_led_dimmer', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.010 * S, 10), matAccent);
        ledDial.rotation.x = Math.PI * 0.5;
        ledDial.position.set(ledX, ledY, 0.004 * S);
        tiltOff.add(ledHousing, ledDiffuser, ledDial);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('top_stack', tiltOff, [0.006 * S, hasCreatorRig ? evfTopY + 0.105 * S : evfTopY + 0.010 * S, -0.004 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('slot_1', tiltOff, [-L.camW * 0.5 - 0.010 * S, camCenterY, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'tool']
    });

    addAutoCollider([baseHub, lowerColumn, clampCollar], { name: 'col_monopod_stand', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(tiltOff, { name: 'col_camera_head', type: 'box', parentNode: tiltOff, layer: 'prop' });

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