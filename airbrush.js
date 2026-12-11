// Asset: airbrush | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Gravity-feed dual-action precision airbrush on weighted studio cradle with PSI console & optional inline moisture trap.
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom

export const meta = {
    id: 'airbrush',
    name: 'Precision Dual-Action Airbrush',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'precision_tool', 'interactive_trigger'],
    sceneTags: ['airbrush', 'painting', 'hobby', 'studio', 'tool', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_cobalt', options: ['studio_cobalt', 'crimson_pro', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasMoistureTrap: { type: 'boolean', group: 'structure', default: true },
        hasCrownGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Studio Cobalt Airbrush',
            values: { colorway: 'studio_cobalt', accentColor: '', cupSize: 1.0, hasMoistureTrap: true, hasCrownGuard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Detail Pen',
            values: { colorway: 'obsidian_gold', accentColor: '', cupSize: 0.75, hasMoistureTrap: false, hasCrownGuard: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Studio Rig',
            values: { colorway: 'crimson_pro', accentColor: '', cupSize: 1.30, hasMoistureTrap: true, hasCrownGuard: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Booth Airbrush',
            values: { colorway: 'studio_cobalt', accentColor: '#00E5FF', cupSize: 1.05, hasMoistureTrap: true, hasCrownGuard: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gold Crown Detailer',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', cupSize: 1.20, hasMoistureTrap: false, hasCrownGuard: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mini_air_compressor', 'acrylic_paint_rack', 'spray_booth_station', 'precision_hobby_knife'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_cobalt', 'crimson_pro', 'obsidian_gold'], 'studio_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupSize = clamp(options.cupSize, 0.75, 1.30, 1.0);
    const hasMoistureTrap = options.hasMoistureTrap !== undefined ? Boolean(options.hasMoistureTrap) : true;
    const hasCrownGuard = options.hasCrownGuard !== undefined ? Boolean(options.hasCrownGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, cupSize, hasMoistureTrap, hasCrownGuard, nightMode, scale: S });

    const PALETTES = {
        studio_cobalt: {
            anodized: '#2F6FD6', chrome: '#CED8E3', brass: '#D4A24C',
            plinth: '#262B34', trim: '#3D4554', hose: '#363D49', glow: '#00E5FF', paint: '#2FB8FF'
        },
        crimson_pro: {
            anodized: '#C93B4B', chrome: '#D6DEE8', brass: '#D8A852',
            plinth: '#2A2528', trim: '#463C40', hose: '#3A3236', glow: '#FF5A72', paint: '#E8485D'
        },
        obsidian_gold: {
            anodized: '#353A44', chrome: '#C4CDD8', brass: '#DEB054',
            plinth: '#22252C', trim: '#484E5A', hose: '#2E323A', glow: '#FF9E2C', paint: '#F2A93B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);
    const paintHex = resolveHex(accentColor, pal.paint);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        footH: 0.022 * S,
        plinthW: 0.64 * S,
        plinthH: 0.135 * S,
        plinthD: 0.94 * S,
        plinthTopY: (0.012 + 0.135) * S,
        bodyY: 0.56 * S,
        rBarrel: 0.048 * S,
        rHandleMax: 0.056 * S,
        rHandleTail: 0.036 * S,
        zTail: -0.54 * S,
        zUnion: -0.10 * S,
        zTrigger: -0.01 * S,
        zValve: 0.03 * S,
        zCup: 0.14 * S,
        zHeadBase: 0.28 * S,
        zNozzleTip: 0.52 * S,
        rCupStem: 0.026 * S,
        rCupTop: 0.092 * cupSize * S,
        cupH: 0.195 * cupSize * S,
        cupTopY: 0.56 * S + 0.032 * S + 0.195 * cupSize * S,
        hasMoistureTrap,
        hasCrownGuard
    });

    const matAnodized = makeMat('mat_ab_anodized', 'primary_surface', {
        color: pal.anodized, roughness: 0.26, metalness: 0.50, hdrMetalness: 0.86, hdrClearcoat: 0.55
    });
    const matChrome = makeMat('mat_ab_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_ab_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.90
    });
    const matKnurl = makeMat('mat_ab_knurl', 'metal_hardware', {
        color: pal.chrome, roughness: 0.54, metalness: 0.46, hdrMetalness: 0.78, microKind: 'knurled_grip'
    });
    const matPlinth = makeMat('mat_ab_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_ab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.28
    });
    const matHose = makeMat('mat_ab_hose', 'cloth_accent', {
        color: pal.hose, roughness: 0.78, metalness: 0.04, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_ab_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matPaint = makeMat('mat_ab_paint', 'primary_surface', {
        color: paintHex, roughness: 0.10, metalness: 0.06, hdrClearcoat: 0.85
    });
    const matGlow = makeMat('mat_ab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        const pt = rHex(applied.accentColor, p.paint);
        if (matByName.mat_ab_anodized) matByName.mat_ab_anodized.color.set(p.anodized);
        if (matByName.mat_ab_chrome) matByName.mat_ab_chrome.color.set(p.chrome);
        if (matByName.mat_ab_brass) matByName.mat_ab_brass.color.set(p.brass);
        if (matByName.mat_ab_plinth) matByName.mat_ab_plinth.color.set(p.plinth);
        if (matByName.mat_ab_paint) matByName.mat_ab_paint.color.set(pt);
        if (matByName.mat_ab_glow) {
            matByName.mat_ab_glow.color.set(g);
            setDayEmissive(matByName.mat_ab_glow, g, 0.32);
            setNightEmissive(matByName.mat_ab_glow, g, 1.45);
        }
    });

    // 1. Weighted Studio Plinth, Feet, Top Tray, PSI Console & Rear Port
    const plinth = markNamedPart(makeMesh(
        'airbrush_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.034 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, 0.012 * S + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.009 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            foot.position.set(sx * (L.plinthW * 0.38), L.footH * 0.5, sz * (L.plinthD * 0.40));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthTray = makeMesh(
        'plinth_top_tray',
        makeRecessedPanel(L.plinthW * 0.84, 0.024 * S, L.plinthD * 0.84, 0.032 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' }),
        matTrim
    );
    plinthTray.position.set(0, L.plinthTopY + 0.006 * S, 0);
    animGroup.add(plinthTray);

    const ledStrip = makeMesh('plinth_led_strip', makeRoundedBox(L.plinthW * 0.58, 0.012 * S, 0.018 * S, 0.004 * S, 2, 2.5), matGlow, false);
    ledStrip.position.set(0, L.plinthTopY - 0.024 * S, L.plinthD * 0.5 - 0.002 * S);
    animGroup.add(ledStrip);

    const plaqueHousing = markNamedPart(makeMesh(
        'psi_console_housing',
        makeRoundedBox(0.32 * S, 0.088 * S, 0.044 * S, 0.012 * S, 2, 2.6),
        matTrim
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.012 * S, [0, -0.010 * S, 0], animGroup);

    const matConsoleDecal = makeCanvasDecal('mat_ab_console_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F141D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8F0F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('PRO-AIR 0.3mm', 28, 58, w * 0.56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('28 PSI', w * 0.64, 62, w * 0.30);
        ctx2d.fillStyle = '#253042';
        ctx2d.fillRect(28, 92, w - 56, 26);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 92, (w - 56) * 0.68, 26);
    }, {
        width: 512, height: 144, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('psi_console_screen', plaqueHousing, matConsoleDecal, [0.275 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearVent = makeMesh(
        'plinth_rear_vent',
        makeRecessedPanel(L.plinthW * 0.54, 0.062 * S, 0.032 * S, 0.016 * S, 0.014 * S, 0.005 * S),
        matTrim
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, 0.012 * S + L.plinthH * 0.5, -L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(rearVent);

    const rearPortGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.020 * S],
        [0.020 * S, 0.024 * S], [0.020 * S, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const rearPort = markNamedPart(makeMesh('plinth_hose_port', rearPortGeo, matBrass));
    rearPort.rotation.x = -Math.PI * 0.5;
    rearPort.position.set(0, 0.012 * S + L.plinthH * 0.54, -L.plinthD * 0.5 + 0.004 * S);
    animGroup.add(rearPort);
    rearPortGeo.dispose();

    // 2. Sculpted Twin-Yoke Studio Cradle Stand
    const standCollarGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.105 * S, 0.026 * S],
        [0.072 * S, 0.044 * S], [0.056 * S, 0.070 * S], [0, 0.070 * S]
    ], 20);
    const standCollar = markNamedPart(makeMesh('stand_base_collar', standCollarGeo, matAnodized));
    standCollar.position.set(0, L.plinthTopY - 0.006 * S, -0.06 * S);
    animGroup.add(standCollar);
    standCollarGeo.dispose();

    const standPost = makeStrutBetween(
        'stand_center_pillar',
        [0, L.plinthTopY + 0.04 * S, -0.06 * S],
        [0, L.bodyY - 0.16 * S, -0.06 * S],
        [0.042 * S, 0.032 * S],
        matChrome,
        { embed: 0.018 * S, radialSeg: 14, parent: animGroup }
    );
    markNamedPart(standPost);

    const standHub = makeMesh('stand_yoke_hub', makeRoundedBox(0.088 * S, 0.074 * S, 0.12 * S, 0.018 * S, 2, 2.5), matTrim);
    standHub.position.set(0, L.bodyY - 0.155 * S, -0.06 * S);
    animGroup.add(standHub);

    const thumbScrewGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S],
        [0.026 * S, 0.026 * S], [0.026 * S, 0.046 * S], [0, 0.046 * S]
    ], 14);
    const thumbScrew = makeMesh('stand_lock_screw', thumbScrewGeo, matBrass);
    thumbScrew.rotation.z = -Math.PI * 0.5;
    thumbScrew.position.set(0.036 * S, L.bodyY - 0.155 * S, -0.06 * S);
    animGroup.add(thumbScrew);
    thumbScrewGeo.dispose();

    const zFrontYoke = 0.21 * S;
    const zRearYoke = -0.25 * S;
    makeStrutBetween(
        'stand_arm_front',
        [0, L.bodyY - 0.155 * S, -0.02 * S],
        [0, L.bodyY - L.rBarrel - 0.012 * S, zFrontYoke],
        [0.022 * S, 0.018 * S],
        matChrome,
        { embed: 0.016 * S, radialSeg: 12, parent: animGroup }
    );
    makeStrutBetween(
        'stand_arm_rear',
        [0, L.bodyY - 0.155 * S, -0.10 * S],
        [0, L.bodyY - L.rHandleMax - 0.010 * S, zRearYoke],
        [0.022 * S, 0.018 * S],
        matChrome,
        { embed: 0.016 * S, radialSeg: 12, parent: animGroup }
    );

    const yokeUShape = (rInner) => {
        const rOut = rInner + 0.020 * S;
        const pts = [];
        for (let i = 0; i <= 8; i++) {
            const a = -Math.PI * 0.12 - (Math.PI * 0.76) * (i / 8);
            pts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
        }
        for (let i = 8; i >= 0; i--) {
            const a = -Math.PI * 0.12 - (Math.PI * 0.76) * (i / 8);
            pts.push([Math.cos(a) * rInner, Math.sin(a) * rInner]);
        }
        return pts;
    };
    const frontYokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeUShape(L.rBarrel * 0.96), 0.044 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }), 0.10);
    const frontYoke = markNamedPart(makeMesh('stand_yoke_front', frontYokeGeo, matPlinth));
    frontYoke.position.set(0, L.bodyY, zFrontYoke);
    animGroup.add(frontYoke);
    frontYokeGeo.dispose();

    const rearYokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeUShape(L.rHandleMax * 0.94), 0.048 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }), 0.10);
    const rearYoke = markNamedPart(makeMesh('stand_yoke_rear', rearYokeGeo, matPlinth));
    rearYoke.position.set(0, L.bodyY, zRearYoke);
    animGroup.add(rearYoke);
    rearYokeGeo.dispose();

    // 3. Airbrush Center Receiver Body & Forward Nozzle Assembly (+Z)
    const receiverLen = L.zHeadBase - L.zUnion;
    const receiverGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.96, 0],
        [L.rBarrel * 1.04, 0.03 * S],
        [L.rBarrel * 1.08, receiverLen * 0.34],
        [L.rBarrel * 1.06, receiverLen * 0.68],
        [L.rBarrel * 0.92, receiverLen * 0.92],
        [L.rBarrel * 0.80, receiverLen],
        [0, receiverLen]
    ], 24);
    const receiverMesh = markNamedPart(makeMesh('airbrush_receiver', receiverGeo, matChrome));
    receiverMesh.rotation.x = Math.PI * 0.5;
    receiverMesh.position.set(0, L.bodyY, L.zUnion);
    animGroup.add(receiverMesh);
    receiverGeo.dispose();

    const headCapLen = 0.175 * S;
    const headCapGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.86, 0],
        [L.rBarrel * 0.86, 0.028 * S],
        [L.rBarrel * 0.72, 0.038 * S],
        [L.rBarrel * 0.62, 0.075 * S],
        [L.rBarrel * 0.54, 0.088 * S],
        [0.024 * S, headCapLen],
        [0, headCapLen]
    ], 22);
    const headCap = markNamedPart(makeMesh('airbrush_head_cap', headCapGeo, matChrome));
    headCap.rotation.x = Math.PI * 0.5;
    headCap.position.set(0, L.bodyY, L.zHeadBase - 0.008 * S);
    animGroup.add(headCap);
    headCapGeo.dispose();

    const headNutGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.92, 0], [L.rBarrel * 0.92, 0.030 * S], [0, 0.030 * S]
    ], 10);
    const headNut = makeMesh('airbrush_head_nut', headNutGeo, matKnurl);
    headNut.rotation.x = Math.PI * 0.5;
    headNut.position.set(0, L.bodyY, L.zHeadBase - 0.004 * S);
    animGroup.add(headNut);
    headNutGeo.dispose();

    const nozzleTipGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.014 * S, 0.036 * S],
        [0.008 * S, 0.058 * S], [0.0045 * S, 0.082 * S], [0, 0.085 * S]
    ], 16);
    const nozzleTip = markNamedPart(makeMesh('airbrush_nozzle_needle', nozzleTipGeo, matBrass));
    nozzleTip.rotation.x = Math.PI * 0.5;
    nozzleTip.position.set(0, L.bodyY, L.zHeadBase + headCapLen - 0.016 * S);
    animGroup.add(nozzleTip);
    nozzleTipGeo.dispose();

    if (hasCrownGuard) {
        const crownRingGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.028 * S, 0.020 * S],
            [0.022 * S, 0.020 * S], [0.022 * S, 0.006 * S], [0, 0.006 * S]
        ], 18);
        const crownRing = markNamedPart(makeMesh('airbrush_crown_ring', crownRingGeo, matAnodized));
        crownRing.rotation.x = Math.PI * 0.5;
        crownRing.position.set(0, L.bodyY, L.zHeadBase + headCapLen - 0.018 * S);
        animGroup.add(crownRing);
        crownRingGeo.dispose();

        const prongGeo = makeRoundedBox(0.008 * S, 0.008 * S, 0.056 * S, 0.0025 * S, 2, 2.4);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const prong = makeMesh(`airbrush_crown_prong_${i + 1}`, prongGeo, matChrome);
            prong.position.set(
                Math.cos(ang) * 0.024 * S,
                L.bodyY + Math.sin(ang) * 0.024 * S,
                L.zHeadBase + headCapLen + 0.018 * S
            );
            animGroup.add(prong);
        }
        prongGeo.dispose();
    }

    // 4. Anodized Rear Handle, Knurled Union Collar & Needle-Tension Dial (-Z)
    const unionRingGeo = makeLatheProfile([
        [0, 0], [L.rHandleMax * 1.02, 0], [L.rHandleMax * 1.02, 0.036 * S], [0, 0.036 * S]
    ], 20);
    const unionRing = markNamedPart(makeMesh('airbrush_union_collar', unionRingGeo, matKnurl));
    unionRing.rotation.x = -Math.PI * 0.5;
    unionRing.position.set(0, L.bodyY, L.zUnion + 0.016 * S);
    animGroup.add(unionRing);
    unionRingGeo.dispose();

    const handleLen = L.zUnion - L.zTail;
    const handleGeo = makeLatheProfile([
        [0, 0],
        [L.rHandleMax * 0.96, 0],
        [L.rHandleMax, handleLen * 0.16],
        [L.rHandleMax * 0.96, handleLen * 0.45],
        [L.rHandleMax * 0.80, handleLen * 0.78],
        [L.rHandleTail, handleLen],
        [0, handleLen]
    ], 24);
    const handleMesh = markNamedPart(makeMesh('airbrush_rear_handle', handleGeo, matAnodized));
    handleMesh.rotation.x = -Math.PI * 0.5;
    handleMesh.position.set(0, L.bodyY, L.zUnion);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    if (hasCrownGuard) {
        const cutawayTrimGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.145 * S, 0.005 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            const slotFrame = makeMesh(`handle_cutaway_trim_${sx > 0 ? 'l' : 'r'}`, cutawayTrimGeo, matBrass);
            slotFrame.position.set(sx * (L.rHandleMax * 0.88), L.bodyY, L.zUnion - handleLen * 0.54);
            animGroup.add(slotFrame);
        }
        cutawayTrimGeo.dispose();
    }

    const tailDialPivot = markNamedPart(mountPivotAtLocal('tail_dial_pivot', animGroup, [0, L.bodyY, L.zTail + 0.008 * S], {
        role: 'rotary_dial', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const dialGeo = makeLatheProfile([
        [0, 0], [L.rHandleTail * 1.06, 0], [L.rHandleTail * 1.08, 0.022 * S],
        [L.rHandleTail * 0.92, 0.034 * S], [L.rHandleTail * 0.82, 0.058 * S],
        [L.rHandleTail * 0.55, 0.068 * S], [0, 0.068 * S]
    ], 20);
    const dialMesh = makeMesh('airbrush_tension_dial', dialGeo, matBrass);
    dialMesh.rotation.x = -Math.PI * 0.5;
    tailDialPivot.add(dialMesh);
    dialGeo.dispose();

    const dialGlowRingGeo = new THREE.TorusGeometry(L.rHandleTail * 0.96, 0.0055 * S, 8, 20);
    const dialGlowRing = makeMesh('airbrush_dial_glow_ring', dialGlowRingGeo, matGlow, false);
    dialGlowRing.position.set(0, 0, -0.018 * S);
    tailDialPivot.add(dialGlowRing);
    dialGlowRingGeo.dispose();

    // Side Brand Badge Plate on Receiver (+X & -X)
    const matSideBadge = makeCanvasDecal('mat_ab_side_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B222C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('AERO-X1', 26, 62, w - 52);
    }, { width: 256, height: 96, transparent: false, roughness: 0.30, metalness: 0.25 });

    const badgeGeo = makeRoundedBox(0.014 * S, 0.032 * S, 0.115 * S, 0.004 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const sidePlate = makeMesh(`receiver_side_plate_${sx > 0 ? 'l' : 'r'}`, badgeGeo, matTrim);
        sidePlate.position.set(sx * (L.rBarrel * 0.98), L.bodyY, L.zUnion + receiverLen * 0.28);
        animGroup.add(sidePlate);
        mountSurfaceDecal(`receiver_badge_${sx > 0 ? 'l' : 'r'}`, sidePlate, matSideBadge, [0.098 * S, 0.024 * S], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    badgeGeo.dispose();

    // 5. Gravity-Feed Paint Cup, Glossy Liquid Paint & Articulated Lid
    const cupBaseY = L.bodyY + 0.032 * S;
    const hStem = 0.048 * S;
    const cupWallT = 0.010 * S;
    const cupGeo = makeLatheProfile([
        [0, 0],
        [L.rCupStem, 0],
        [L.rCupStem * 1.12, hStem],
        [L.rCupTop * 0.88, hStem + (L.cupH - hStem) * 0.42],
        [L.rCupTop, L.cupH - 0.014 * S],
        [L.rCupTop * 1.05, L.cupH - 0.006 * S],
        [L.rCupTop * 1.03, L.cupH],
        [L.rCupTop - cupWallT, L.cupH],
        [L.rCupTop * 0.84 - cupWallT, hStem + (L.cupH - hStem) * 0.40],
        [L.rCupStem * 0.65, hStem + 0.012 * S],
        [0, hStem + 0.012 * S]
    ], 24);
    const cupMesh = markNamedPart(makeMesh('airbrush_paint_cup', cupGeo, matChrome));
    cupMesh.position.set(0, cupBaseY, L.zCup);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const rPaintSurface = (L.rCupTop - cupWallT) * 0.91;
    const paintGeo = makeLatheProfile([
        [0, 0], [rPaintSurface * 0.72, 0], [rPaintSurface, 0.028 * S],
        [rPaintSurface * 0.96, 0.034 * S], [rPaintSurface * 0.50, 0.030 * S], [0, 0.028 * S]
    ], 20);
    const paintMesh = markNamedPart(makeMesh('airbrush_paint_fill', paintGeo, matPaint));
    paintMesh.position.set(0, cupBaseY + L.cupH - 0.062 * S, L.zCup);
    animGroup.add(paintMesh);
    paintGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.cupTopY, L.zCup - L.rCupTop * 0.92], {
        role: 'hinge_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-0.36, 0, 0], pos: [0, 0, 0] });
    const lidGeo = makeLatheProfile([
        [0, 0], [L.rCupTop * 0.96, 0], [L.rCupTop * 1.04, 0.008 * S],
        [L.rCupTop * 1.04, 0.020 * S], [L.rCupTop * 0.84, 0.034 * S],
        [0.024 * S, 0.040 * S], [0.024 * S, 0.056 * S],
        [0.032 * S, 0.064 * S], [0.026 * S, 0.072 * S], [0, 0.072 * S]
    ], 22);
    const lidMesh = markNamedPart(makeMesh('airbrush_cup_lid', lidGeo, matAnodized));
    lidMesh.position.set(0, 0, L.rCupTop * 0.92);
    lidOffset.add(lidMesh);
    lidGeo.dispose();

    // 6. Articulated Dual-Action Finger Trigger
    const triggerCollar = makeMesh('airbrush_trigger_saddle', makeRoundedBox(0.052 * S, 0.034 * S, 0.076 * S, 0.010 * S, 2, 2.5), matBrass);
    triggerCollar.position.set(0, L.bodyY + L.rBarrel * 0.94, L.zTrigger);
    animGroup.add(triggerCollar);

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.bodyY + L.rBarrel * 0.96, L.zTrigger], {
        role: 'trigger_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 0] }
    }));
    const triggerStemGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.013 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const triggerStem = makeMesh('airbrush_trigger_stem', triggerStemGeo, matChrome);
    triggerPivot.add(triggerStem);
    triggerStemGeo.dispose();

    const triggerPadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, 0], [0.032 * S, 0.008 * S], [0.036 * S, 0.024 * S],
        [0.004 * S, 0.028 * S], [-0.032 * S, 0.022 * S]
    ], 0.044 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const triggerPad = markNamedPart(makeMesh('airbrush_trigger_pad', triggerPadGeo, matKnurl));
    triggerPad.position.set(0, 0.062 * S, 0);
    triggerPivot.add(triggerPad);
    triggerPadGeo.dispose();

    // 7. Air Valve Assembly, Side MAC Knob & Conditional Inline Moisture Trap + Braided Hose
    const valveGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.032 * S],
        [0.032 * S, 0.040 * S], [0.032 * S, 0.076 * S],
        [0.028 * S, 0.095 * S], [0, 0.095 * S]
    ], 14);
    const valveMesh = markNamedPart(makeMesh('airbrush_air_valve', valveGeo, matBrass));
    valveMesh.position.set(0, L.bodyY - L.rBarrel - 0.078 * S, L.zValve);
    animGroup.add(valveMesh);
    valveGeo.dispose();

    // Asymmetric Side MAC (Micro Air Control) Dial on +X
    const macKnobGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.026 * S],
        [0.026 * S, 0.032 * S], [0.026 * S, 0.050 * S], [0, 0.050 * S]
    ], 16);
    const macKnob = markNamedPart(makeMesh('airbrush_mac_dial', macKnobGeo, matAnodized));
    macKnob.rotation.z = -Math.PI * 0.5;
    macKnob.position.set(0.022 * S, L.bodyY - L.rBarrel - 0.034 * S, L.zValve);
    animGroup.add(macKnob);
    macKnobGeo.dispose();

    const valveBotY = L.bodyY - L.rBarrel - 0.078 * S;
    if (hasMoistureTrap) {
        const trapTopY = valveBotY + 0.008 * S;
        const trapH = 0.165 * S;
        const rTrap = 0.040 * S;

        const trapTopCapGeo = makeLatheProfile([
            [0, 0], [rTrap * 1.04, 0], [rTrap * 1.04, 0.026 * S], [0.026 * S, 0.034 * S], [0, 0.034 * S]
        ], 18);
        const trapTopCap = makeMesh('moisture_trap_cap_top', trapTopCapGeo, matBrass);
        trapTopCap.position.set(0, trapTopY - 0.028 * S, L.zValve);
        animGroup.add(trapTopCap);
        trapTopCapGeo.dispose();

        const trapFilterGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.020 * S, 0.095 * S], [0, 0.095 * S]
        ], 14);
        const trapFilter = makeMesh('moisture_trap_filter_core', trapFilterGeo, matBrass);
        trapFilter.position.set(0, trapTopY - 0.125 * S, L.zValve);
        animGroup.add(trapFilter);
        trapFilterGeo.dispose();

        const trapGlassGeo = makeLatheProfile([
            [0, 0], [rTrap, 0], [rTrap, 0.115 * S], [0, 0.115 * S]
        ], 20);
        const trapGlass = markNamedPart(makeMesh('moisture_trap_glass', trapGlassGeo, matGlass, false));
        trapGlass.position.set(0, trapTopY - 0.140 * S, L.zValve);
        animGroup.add(trapGlass);
        trapGlassGeo.dispose();

        const trapBotCapGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.024 * S, 0.018 * S],
            [rTrap * 1.04, 0.024 * S], [rTrap * 1.04, 0.046 * S], [0, 0.046 * S]
        ], 18);
        const trapBotCap = makeMesh('moisture_trap_cap_bot', trapBotCapGeo, matBrass);
        trapBotCap.position.set(0, trapTopY - trapH - 0.012 * S, L.zValve);
        animGroup.add(trapBotCap);
        trapBotCapGeo.dispose();

        const trapBotY = trapTopY - trapH - 0.008 * S;
        const hoseGeo = makeTaperedTube([
            [0, trapBotY, L.zValve],
            [0.018 * S, trapBotY - 0.068 * S, L.zValve - 0.05 * S],
            [0.088 * S, L.plinthTopY + 0.055 * S, -0.18 * S],
            [0.062 * S, L.plinthTopY + 0.036 * S, -0.36 * S],
            [0, 0.012 * S + L.plinthH * 0.54, -L.plinthD * 0.5 - 0.012 * S]
        ], 0.015 * S, 24, 10, { capEnds: true });
        const hoseMesh = markNamedPart(makeMesh('airbrush_braided_hose', hoseGeo, matHose));
        animGroup.add(hoseMesh);
        hoseGeo.dispose();
    } else {
        const barbGeo = makeLatheProfile([
            [0, 0], [0.013 * S, 0], [0.017 * S, 0.016 * S],
            [0.014 * S, 0.026 * S], [0.022 * S, 0.040 * S],
            [0.022 * S, 0.058 * S], [0, 0.058 * S]
        ], 14);
        const barbMesh = markNamedPart(makeMesh('airbrush_quick_barb', barbGeo, matChrome));
        barbMesh.position.set(0, valveBotY - 0.050 * S, L.zValve);
        animGroup.add(barbMesh);
        barbGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.cupTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('muzzle_fx', animGroup, [0, L.bodyY, L.zNozzleTip + 0.016 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('pipe_port', animGroup, [0, 0.012 * S + L.plinthH * 0.54, -L.plinthD * 0.5 - 0.040 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, plaqueHousing, standCollar], {
        name: 'col_airbrush_plinth', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider([receiverMesh, handleMesh, headCap, cupMesh], {
        name: 'col_airbrush_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment'
    });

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