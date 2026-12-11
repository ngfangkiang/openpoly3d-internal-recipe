// Asset: gas_mask_filter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// CBRN 40mm NATO gas mask filter canister with tethered dust cap, saturation gauge pod & 360-degree industrial detailing.

export const meta = {
    id: 'gas_mask_filter',
    name: 'Gas Mask Filter',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_filter', 'hazmat_gear'],
    sceneTags: ['gas_mask_filter', 'filter', 'canister', 'cbrn', 'survival', 'tactical', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'military_olive', options: ['military_olive', 'hazmat_yellow', 'tactical_black', 'arctic_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canisterHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        hasProtectiveCap: { type: 'boolean', group: 'structure', default: true },
        hasGaugeModule: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'CBRN Olive Filter',
            values: { colorway: 'military_olive', accentColor: '', canisterHeight: 1.0, hasProtectiveCap: true, hasGaugeModule: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tactical Canister',
            values: { colorway: 'tactical_black', accentColor: '', canisterHeight: 0.80, hasProtectiveCap: false, hasGaugeModule: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Heavy Hazmat Cartridge',
            values: { colorway: 'hazmat_yellow', accentColor: '', canisterHeight: 1.24, hasProtectiveCap: true, hasGaugeModule: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Night Ops Telemetry Filter',
            values: { colorway: 'tactical_black', accentColor: '#00E5FF', canisterHeight: 1.05, hasProtectiveCap: true, hasGaugeModule: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arctic Open-Thread Unit',
            values: { colorway: 'arctic_white', accentColor: '#FF9E2C', canisterHeight: 0.92, hasProtectiveCap: false, hasGaugeModule: true, nightMode: false, scale: 1.08 }
        }
    },
    relatedAssets: ['tactical_gas_mask', 'hazmat_medkit_case', 'geiger_counter_unit', 'survival_canteen_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['military_olive', 'hazmat_yellow', 'tactical_black', 'arctic_white'], 'military_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canisterHeight = clamp(options.canisterHeight, 0.78, 1.28, 1.0);
    const hasProtectiveCap = options.hasProtectiveCap !== undefined ? Boolean(options.hasProtectiveCap) : true;
    const hasGaugeModule = options.hasGaugeModule !== undefined ? Boolean(options.hasGaugeModule) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, canisterHeight, hasProtectiveCap, hasGaugeModule, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        military_olive: { body: '#4A5D3F', band: '#D9A528', rubber: '#2B3036', metal: '#B4BFC9', darkMetal: '#3A414A', glow: '#39E66B' },
        hazmat_yellow: { body: '#E0AC2B', band: '#282D34', rubber: '#262A30', metal: '#BCC6D0', darkMetal: '#373E47', glow: '#FF9E2C' },
        tactical_black: { body: '#363D47', band: '#C93B4B', rubber: '#21252B', metal: '#A8B3BE', darkMetal: '#2D333B', glow: '#00E5FF' },
        arctic_white: { body: '#DCE4EC', band: '#E06D2B', rubber: '#333B44', metal: '#BAC5D0', darkMetal: '#3D454F', glow: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.military_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBody: 0.152 * S,
        bodyH: 0.245 * canisterHeight * S,
        rNeck: 0.056 * S,
        neckH: 0.068 * S,
        baseH: 0.024 * S,
        bandBotY: 0.245 * canisterHeight * S * 0.64,
        bandTopY: 0.245 * canisterHeight * S * 0.77,
        rGauge: 0.046 * S,
        gaugeDepth: 0.044 * S,
        gaugeY: 0.245 * canisterHeight * S * 0.44,
        rCap: 0.068 * S,
        capH: 0.056 * S,
        hasProtectiveCap,
        hasGaugeModule
    });

    const matBody = makeMat('mat_filter_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.18,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matBand = makeMat('mat_filter_band', 'secondary_trim', {
        color: pal.band, roughness: 0.40, metalness: 0.10
    });
    const matRubber = makeMat('mat_filter_rubber', 'cloth_accent', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_filter_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56,
        hdrMetalness: 0.88, microKind: 'metal'
    });
    const matDarkMetal = makeMat('mat_filter_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.52, metalness: 0.46,
        hdrMetalness: 0.74, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matEmissive = makeMat('mat_status_led', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('mat_filter_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 28, 34, 0.90)';
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 18);
        ctx.fill();
        ctx.strokeStyle = '#E5B83B';
        ctx.lineWidth = 7;
        ctx.stroke();

        ctx.fillStyle = '#E5B83B';
        ctx.beginPath();
        ctx.moveTo(96, 56);
        ctx.lineTo(148, 146);
        ctx.lineTo(44, 146);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#181C22';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('!', 96, 134, 48);

        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('CBRN-40', 176, 96, w - 208);

        ctx.fillStyle = '#E5B83B';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('A2B2E2K2-P3', 176, 138, w - 208);

        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('NATO STANAG 4155', 46, 198, w - 92);

        for (let i = 0; i < 16; i++) {
            const bw = (i % 3 === 0) ? 7 : 4;
            ctx.fillStyle = '#DCE4EC';
            ctx.fillRect(318 + i * 10, 174, bw, 36);
        }
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.05 });

    const matRearDecal = makeCanvasDecal('mat_filter_rear_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 28, 34, 0.86)';
        ctx.beginPath();
        ctx.roundRect(18, 18, w - 36, h - 36, 14);
        ctx.fill();
        ctx.strokeStyle = '#9BA8B4';
        ctx.lineWidth = 5;
        ctx.stroke();

        ctx.fillStyle = '#F0F4F8';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('LOT 2026-09B', w * 0.5, 86, w - 80);

        ctx.fillStyle = '#E5B83B';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('CHECK SEAL BEFORE USE', w * 0.5, 136, w - 80);

        ctx.fillStyle = '#B0BCC8';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('MAX 8HR TOXIC EXPOSURE', w * 0.5, 184, w - 80);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.04 });

    const matGaugeDial = makeCanvasDecal('mat_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#1A2026';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        const arcs = [
            { a0: Math.PI * 0.78, a1: Math.PI * 1.38, col: '#39E66B' },
            { a0: Math.PI * 1.40, a1: Math.PI * 1.82, col: '#F5B027' },
            { a0: Math.PI * 1.84, a1: Math.PI * 2.22, col: '#E5484D' }
        ];
        ctx.lineWidth = 18;
        for (const a of arcs) {
            ctx.strokeStyle = a.col;
            ctx.beginPath();
            ctx.arc(cx, cy, rad * 0.78, a.a0, a.a1);
            ctx.stroke();
        }

        ctx.strokeStyle = '#E6EDF3';
        ctx.lineWidth = 4;
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.62, cy + Math.sin(ang) * rad * 0.62);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.88, cy + Math.sin(ang) * rad * 0.88);
            ctx.stroke();
        }

        ctx.strokeStyle = '#FF5A36';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(Math.PI * 1.15) * rad * 0.66, cy + Math.sin(Math.PI * 1.15) * rad * 0.66);
        ctx.stroke();

        ctx.fillStyle = '#C8D2DC';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#DCE4EC';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('FILT %', cx, cy + rad * 0.48, rad * 1.1);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.05,
        dayEmissive: '#1A2026', dayEmissiveIntensity: 0.0,
        nightEmissive: '#39E66B', nightEmissiveIntensity: 0.42
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.military_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_filter_body) matByName.mat_filter_body.color.set(p.body);
        if (matByName.mat_filter_band) matByName.mat_filter_band.color.set(p.band);
        if (matByName.mat_filter_rubber) matByName.mat_filter_rubber.color.set(p.rubber);
        if (matByName.mat_filter_metal) matByName.mat_filter_metal.color.set(p.metal);
        if (matByName.mat_filter_dark_metal) matByName.mat_filter_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_status_led) {
            matByName.mat_status_led.color.set(g);
            setDayEmissive(matByName.mat_status_led, g, 0.45);
            setNightEmissive(matByName.mat_status_led, g, 1.55);
        }
    });

    const baseBumperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBody * 0.88, 0],
        [L.rBody * 1.03, 0.006 * S],
        [L.rBody * 1.04, L.baseH * 0.65],
        [L.rBody * 0.98, L.baseH],
        [0, L.baseH]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('canister_base_bumper', baseBumperGeo, matRubber)));
    baseBumperGeo.dispose();

    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH * 0.7],
        [L.rBody * 0.96, L.baseH * 0.7],
        [L.rBody * 1.022, L.baseH + 0.010 * S],
        [L.rBody * 0.995, L.baseH + 0.020 * S],
        [L.rBody, L.baseH + 0.026 * S],
        [L.rBody, L.bodyH - 0.050 * S],
        [L.rBody * 1.026, L.bodyH - 0.040 * S],
        [L.rBody * 1.026, L.bodyH - 0.030 * S],
        [L.rBody * 0.985, L.bodyH - 0.022 * S],
        [L.rBody * 0.82, L.bodyH - 0.006 * S],
        [L.rNeck * 1.30, L.bodyH],
        [0, L.bodyH]
    ], 28));
    const canisterBody = markNamedPart(makeMesh('canister_body', bodyGeo, matBody));
    animGroup.add(canisterBody);
    bodyGeo.dispose();

    const bandGeo = makeLatheProfile([
        [L.rBody * 0.995, L.bandBotY],
        [L.rBody + 0.004 * S, L.bandBotY + 0.003 * S],
        [L.rBody + 0.004 * S, L.bandTopY - 0.003 * S],
        [L.rBody * 0.995, L.bandTopY]
    ], 28);
    animGroup.add(markNamedPart(makeMesh('canister_hazard_band', bandGeo, matBand)));
    bandGeo.dispose();

    const crimpRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.96, L.bodyH - 0.036 * S],
        [L.rBody * 1.036, L.bodyH - 0.032 * S],
        [L.rBody * 1.036, L.bodyH - 0.020 * S],
        [L.rBody * 0.94, L.bodyH - 0.016 * S]
    ], 24));
    animGroup.add(makeMesh('canister_top_crimp', crimpRingGeo, matMetal));
    crimpRingGeo.dispose();

    const shoulderCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH - 0.006 * S],
        [L.rNeck * 1.48, L.bodyH - 0.006 * S],
        [L.rNeck * 1.44, L.bodyH + 0.014 * S],
        [L.rNeck * 1.16, L.bodyH + 0.018 * S],
        [0, L.bodyH + 0.018 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('canister_shoulder_collar', shoulderCollarGeo, matDarkMetal)));
    shoulderCollarGeo.dispose();

    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH + 0.010 * S],
        [L.rNeck * 1.02, L.bodyH + 0.010 * S],
        [L.rNeck * 1.02, L.bodyH + L.neckH - 0.006 * S],
        [L.rNeck * 0.94, L.bodyH + L.neckH],
        [L.rNeck * 0.76, L.bodyH + L.neckH],
        [L.rNeck * 0.76, L.bodyH + L.neckH - 0.024 * S],
        [0, L.bodyH + L.neckH - 0.024 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('filter_thread_neck', neckGeo, matMetal)));
    neckGeo.dispose();

    const gasketGeo = makeLatheProfile([
        [L.rNeck * 0.98, L.bodyH + 0.014 * S],
        [L.rNeck * 1.24, L.bodyH + 0.017 * S],
        [L.rNeck * 1.24, L.bodyH + 0.026 * S],
        [L.rNeck * 0.98, L.bodyH + 0.028 * S]
    ], 20);
    animGroup.add(makeMesh('filter_neck_gasket', gasketGeo, matRubber));
    gasketGeo.dispose();

    const threadRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.98, -0.0045 * S],
        [L.rNeck * 1.12, -0.0018 * S],
        [L.rNeck * 1.12, 0.0018 * S],
        [L.rNeck * 0.98, 0.0045 * S]
    ], 20));
    for (let i = 0; i < 3; i++) {
        const ring = makeMesh(`filter_thread_ridge_${i + 1}`, threadRingGeo, matMetal);
        ring.position.y = L.bodyH + 0.032 * S + i * 0.0125 * S;
        animGroup.add(ring);
    }
    threadRingGeo.dispose();

    const intakeCoreGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH - 0.026 * S],
        [L.rNeck * 0.75, L.bodyH + L.neckH - 0.026 * S],
        [L.rNeck * 0.75, L.bodyH + L.neckH - 0.014 * S],
        [0, L.bodyH + L.neckH - 0.014 * S]
    ], 16);
    animGroup.add(makeMesh('filter_charcoal_core', intakeCoreGeo, matDarkMetal));
    intakeCoreGeo.dispose();

    const baffleGeo = makeRoundedBox(L.rNeck * 1.44, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 2; i++) {
        const baffle = makeMesh(`filter_intake_baffle_${i + 1}`, baffleGeo, matMetal);
        baffle.position.set(0, L.bodyH + L.neckH - 0.012 * S, 0);
        baffle.rotation.y = i * Math.PI * 0.5;
        animGroup.add(baffle);
    }
    baffleGeo.dispose();

    const gripRibH = (L.bodyH - L.baseH) * 0.56;
    const gripRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, gripRibH, 0.018 * S, 0.006 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const rib = makeMesh(`canister_grip_rib_${i + 1}`, gripRibGeo, matRubber);
        rib.position.set(Math.cos(ang) * (L.rBody - 0.001 * S), L.baseH + gripRibH * 0.52 + 0.008 * S, Math.sin(ang) * (L.rBody - 0.001 * S));
        rib.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(rib);
    }
    gripRibGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const rRiv = L.rNeck * 1.32;
        const riv = makeMesh(`canister_shoulder_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.position.set(Math.cos(ang) * rRiv, L.bodyH + 0.015 * S, Math.sin(ang) * rRiv);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const sideLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.026 * S, 0.006 * S, 2, 2.3));
    const sideLug = makeMesh('filter_lanyard_lug', sideLugGeo, matDarkMetal);
    sideLug.position.set(-(L.rBody + 0.004 * S), L.bodyH * 0.52, 0);
    animGroup.add(sideLug);
    sideLugGeo.dispose();

    const dRingPts = [
        [-(L.rBody + 0.012 * S), L.bodyH * 0.52 + 0.012 * S, 0],
        [-(L.rBody + 0.032 * S), L.bodyH * 0.52 + 0.006 * S, 0],
        [-(L.rBody + 0.032 * S), L.bodyH * 0.52 - 0.018 * S, 0],
        [-(L.rBody + 0.012 * S), L.bodyH * 0.52 - 0.012 * S, 0]
    ];
    const dRingGeo = makeTaperedTube(dRingPts, 0.005 * S, 12, 6, { profile: 'round' });
    animGroup.add(makeMesh('filter_lanyard_ring', dRingGeo, matMetal));
    dRingGeo.dispose();

    const decalH = Math.min(0.088 * S, (L.bandBotY - L.baseH - 0.022 * S) * 0.84);
    const decalW = decalH * 2.0;
    const decalCenterY = (L.baseH + 0.018 * S + L.bandBotY) * 0.5;
    const bodyMidY = (L.baseH * 0.7 + L.bodyH) * 0.5;
    const decalOffsetV = decalCenterY - bodyMidY;

    mountSurfaceDecal('filter_front_label', canisterBody, matFrontDecal, [decalW, decalH], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, decalOffsetV], conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('filter_rear_label', canisterBody, matRearDecal, [decalW * 0.92, decalH * 0.90], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, decalOffsetV], conformToSurface: 'auto', parent: animGroup
    });

    if (L.hasProtectiveCap) {
        const capBaseY = L.bodyH + L.neckH - L.capH * 0.62;
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, capBaseY],
            [L.rCap * 1.04, capBaseY],
            [L.rCap * 1.04, capBaseY + 0.012 * S],
            [L.rCap, capBaseY + 0.015 * S],
            [L.rCap, capBaseY + L.capH - 0.010 * S],
            [L.rCap * 0.88, capBaseY + L.capH],
            [0, capBaseY + L.capH]
        ], 22));
        animGroup.add(markNamedPart(makeMesh('filter_dust_cap', capGeo, matRubber)));
        capGeo.dispose();

        const capCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, capBaseY + L.capH - 0.002 * S],
            [L.rCap * 0.58, capBaseY + L.capH - 0.002 * S],
            [L.rCap * 0.50, capBaseY + L.capH + 0.008 * S],
            [0, capBaseY + L.capH + 0.008 * S]
        ], 16));
        animGroup.add(makeMesh('filter_cap_badge', capCrownGeo, matBand));
        capCrownGeo.dispose();

        const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.032 * S, 0.004 * S, 2, 2.3));
        const pullTab = makeMesh('filter_cap_pull_tab', pullTabGeo, matRubber);
        pullTab.position.set(0, capBaseY + 0.014 * S, L.rCap + 0.010 * S);
        animGroup.add(pullTab);
        pullTabGeo.dispose();

        const tetherCollarGeo = makeLatheProfile([
            [L.rNeck * 1.14, L.bodyH + 0.016 * S],
            [L.rNeck * 1.32, L.bodyH + 0.018 * S],
            [L.rNeck * 1.32, L.bodyH + 0.028 * S],
            [L.rNeck * 1.14, L.bodyH + 0.030 * S]
        ], 18);
        animGroup.add(makeMesh('filter_tether_collar', tetherCollarGeo, matRubber));
        tetherCollarGeo.dispose();

        const tetherPts = [
            [-(L.rNeck * 1.24), L.bodyH + 0.023 * S, 0],
            [-(L.rCap + 0.024 * S), L.bodyH + 0.034 * S, 0],
            [-(L.rCap + 0.024 * S), capBaseY + L.capH * 0.56, 0],
            [-(L.rCap - 0.004 * S), capBaseY + L.capH * 0.56, 0]
        ];
        const tetherGeo = makeTaperedTube(tetherPts, 0.0055 * S, 12, 6, { profile: 'strap', aspect: 1.5 });
        animGroup.add(makeMesh('filter_cap_tether', tetherGeo, matRubber));
        tetherGeo.dispose();
    }

    if (L.hasGaugeModule) {
        const podX = L.rBody + L.gaugeDepth * 0.36;
        const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gaugeDepth, L.rGauge * 2.15, L.rGauge * 2.15, 0.010 * S, 2, 2.4));
        const housing = markNamedPart(makeMesh('gauge_housing', housingGeo, matDarkMetal));
        housing.position.set(podX, L.gaugeY, 0);
        animGroup.add(housing);
        housingGeo.dispose();

        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rGauge * 0.96, 0],
            [L.rGauge * 0.96, 0.018 * S],
            [L.rGauge * 0.78, 0.022 * S],
            [L.rGauge * 0.78, 0.010 * S],
            [0, 0.010 * S]
        ], 22));
        const bezel = markNamedPart(makeMesh('gauge_bezel', bezelGeo, matMetal));
        bezel.position.set(podX + L.gaugeDepth * 0.42, L.gaugeY, 0);
        bezel.rotation.z = -Math.PI * 0.5;
        animGroup.add(bezel);
        bezelGeo.dispose();

        const dialPlateGeo = makeRoundedBox(0.008 * S, L.rGauge * 1.56, L.rGauge * 1.56, 0.002 * S, 1, 2.0);
        const dialPlate = makeMesh('gauge_dial_plate', dialPlateGeo, matDarkMetal);
        dialPlate.position.set(podX + L.gaugeDepth * 0.42 + 0.009 * S, L.gaugeY, 0);
        animGroup.add(dialPlate);
        dialPlateGeo.dispose();

        mountSurfaceDecal('gauge_dial_decal', dialPlate, matGaugeDial, [L.rGauge * 1.42, L.rGauge * 1.42], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0025 * S, conformToSurface: false, parent: animGroup
        });

        const glassGeo = makeLatheProfile([
            [0, 0],
            [L.rGauge * 0.78, 0],
            [L.rGauge * 0.78, 0.004 * S],
            [L.rGauge * 0.52, 0.009 * S],
            [0, 0.011 * S]
        ], 18);
        const glassMesh = makeMesh('gauge_lens_glass', glassGeo, matGlass, false);
        glassMesh.position.set(podX + L.gaugeDepth * 0.42 + 0.016 * S, L.gaugeY, 0);
        glassMesh.rotation.z = -Math.PI * 0.5;
        animGroup.add(glassMesh);
        glassGeo.dispose();

        const portGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]
        ], 12));
        const portMesh = makeMesh('gauge_shoulder_port', portGeo, matMetal);
        portMesh.position.set(L.rBody * 0.72, L.bodyH - 0.014 * S, 0);
        animGroup.add(portMesh);
        portGeo.dispose();

        const tubePts = [
            [podX, L.gaugeY + L.rGauge * 0.96, 0],
            [L.rBody + 0.024 * S, L.bodyH - 0.026 * S, 0],
            [L.rBody * 0.94, L.bodyH + 0.004 * S, 0],
            [L.rBody * 0.72, L.bodyH + 0.002 * S, 0]
        ];
        const sensorTubeGeo = makeTaperedTube(tubePts, 0.0065 * S, 12, 6, { profile: 'round' });
        animGroup.add(makeMesh('gauge_sensor_tube', sensorTubeGeo, matRubber));
        sensorTubeGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [podX + L.gaugeDepth * 0.44, L.gaugeY + L.rGauge * 0.78, L.rGauge * 0.68], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
        });
        const ledGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
        corePivot.add(markNamedPart(makeMesh('gauge_status_led', ledGeo, matEmissive, false)));
        ledGeo.dispose();
    } else {
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyH + 0.017 * S, L.rNeck * 1.32], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
        });
        const ledBezelGeo = makeLatheProfile([
            [0, -0.004 * S], [0.012 * S, -0.004 * S], [0.012 * S, 0.003 * S], [0, 0.003 * S]
        ], 12);
        corePivot.add(makeMesh('shoulder_led_bezel', ledBezelGeo, matMetal));
        ledBezelGeo.dispose();

        const ledGeo = new THREE.SphereGeometry(0.008 * S, 10, 8);
        const ledMesh = markNamedPart(makeMesh('shoulder_status_led', ledGeo, matEmissive, false));
        ledMesh.position.set(0, 0.003 * S, 0);
        corePivot.add(ledMesh);
        ledGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('thread_port', animGroup, [0, L.bodyH + L.neckH, 0], [0, 0, 0], { provides: 'pipe_port', accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_filter_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}