// Asset: sewer_overflow_weir | Pack: water_river | OpenPoly3D V1.0 Recipe
// Modular 2.000m sewer overflow weir with sliding sluice gate, handwheel actuator, overflow flap, and scrolling caustics.
export const meta = {
    id: 'sewer_overflow_weir',
    name: 'Sewer Overflow Weir',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sluice_gate', 'water_overflow', 'tiling_channel'],
    sceneTags: ['sewer', 'weir', 'water', 'channel', 'industrial', 'modular', 'drainage'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'municipal_concrete', options: ['municipal_concrete', 'victorian_brick', 'cyber_drainage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        weirHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        hasTrashScreen: { type: 'boolean', group: 'structure', default: true },
        hasSideBypassPipe: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Municipal CSO Weir',
            values: { colorway: 'municipal_concrete', accentColor: '', weirHeight: 2.0, hasTrashScreen: true, hasSideBypassPipe: true, openAmount: 0.2, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Spillway',
            values: { colorway: 'municipal_concrete', accentColor: '', weirHeight: 1.6, hasTrashScreen: false, hasSideBypassPipe: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'High Flood Relief Weir',
            values: { colorway: 'victorian_brick', accentColor: '', weirHeight: 2.4, hasTrashScreen: true, hasSideBypassPipe: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Cyber Drainage',
            values: { colorway: 'cyber_drainage', accentColor: '#00E5FF', weirHeight: 2.0, hasTrashScreen: true, hasSideBypassPipe: false, openAmount: 0.6, nightMode: true }
        },
        alt_silhouette: {
            label: 'Victorian Brick Bypass',
            values: { colorway: 'victorian_brick', accentColor: '#FF9E2C', weirHeight: 2.2, hasTrashScreen: false, hasSideBypassPipe: true, openAmount: 0.4, nightMode: false }
        }
    },
    relatedAssets: ['sewer_tunnel_arch', 'industrial_pump_station', 'stormwater_grate_tile', 'canal_lock_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['municipal_concrete', 'victorian_brick', 'cyber_drainage'], 'municipal_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const weirHeight = clamp(options.weirHeight, 1.6, 2.4, 2.0);
    const hasTrashScreen = options.hasTrashScreen !== undefined ? Boolean(options.hasTrashScreen) : true;
    const hasSideBypassPipe = options.hasSideBypassPipe !== undefined ? Boolean(options.hasSideBypassPipe) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, weirHeight, hasTrashScreen, hasSideBypassPipe, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        municipal_concrete: {
            concrete: '#7C848E', trim: '#4E5660', iron: '#38414C', brass: '#D4A24C',
            waterDeep: '#1E4F4C', waterMid: '#2D6E68', waterFoam: '#C4ECE6', beacon: '#FF9E2C', hazard: '#E5B23A'
        },
        victorian_brick: {
            concrete: '#8D5446', trim: '#4B464B', iron: '#2F353D', brass: '#D4A24C',
            waterDeep: '#1B473F', waterMid: '#286157', waterFoam: '#B8E0D6', beacon: '#FF9E2C', hazard: '#D99B38'
        },
        cyber_drainage: {
            concrete: '#5A6473', trim: '#343D4A', iron: '#7C8B9E', brass: '#D69F42',
            waterDeep: '#124D59', waterMid: '#1E7887', waterFoam: '#9CF5F0', beacon: '#00E5FF', hazard: '#26C6DA'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.municipal_concrete;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: weirHeight,
        channelD: 1.44,
        bedH: 0.18,
        pierW: 0.44,
        pierD: 0.86,
        channelW: 1.12,
        throatW: 0.68,
        weirCrestY: 0.78,
        sillY: 0.22,
        sluiceH: 0.64,
        sluiceSlideMax: 0.56,
        catwalkY: weirHeight + 0.03,
        rWheel: 0.19,
        rPipe: 0.085,
        rGauge: 0.068,
        rBeacon: 0.056
    });

    const matConcrete = makeMat('mat_weir_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_weir_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_weir_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_weir_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_weir_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.48, metalness: 0.10
    });

    const waterTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 42,
        colorRamp: [pal.waterDeep, pal.waterMid, pal.waterFoam, pal.waterFoam]
    });
    const matWater = makeMat('mat_weir_water', 'glass_clear', {
        color: '#FFFFFF', map: waterTex, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.84, depthWrite: false
    });
    registerMaterialEffect(matWater, { scrollUV: [0.0, 0.28] });

    const matFoam = makeMat('mat_weir_foam', 'cloth_accent', {
        color: pal.waterFoam, roughness: 0.42, metalness: 0.02
    });
    const matBeacon = makeMat('mat_weir_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDepthDecal = makeCanvasDecal('mat_decal_depth_staff', (ctx, w, h) => {
        ctx.fillStyle = '#F5F7FA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1F262E';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(8, 8, w - 16, h * 0.20);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MAX', w * 0.5, h * 0.135, w - 24);
        ctx.fillStyle = '#1F262E';
        const ticks = ['1.5M', '1.0M', '0.5M'];
        for (let i = 0; i < 10; i++) {
            const ty = h * 0.24 + i * (h * 0.072);
            const major = i % 3 === 0;
            ctx.fillRect(10, ty, major ? w * 0.36 : w * 0.20, 8);
            if (major && ticks[i / 3]) {
                ctx.font = 'bold 24px monospace';
                ctx.textAlign = 'right';
                ctx.fillText(ticks[i / 3], w - 14, ty + 10, w * 0.52);
            }
        }
    }, { width: 128, height: 384, roughness: 0.55, metalness: 0.04, transparent: false });

    const matHazardDecal = makeCanvasDecal('mat_decal_cso_plate', (ctx, w, h) => {
        ctx.fillStyle = '#E5B23A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2329';
        for (let x = -h; x < w + h; x += 44) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + 20, 0);
            ctx.lineTo(x - 16, h);
            ctx.lineTo(x - 36, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2329';
        ctx.fillRect(28, 22, w - 56, h - 44);
        ctx.strokeStyle = '#E5B23A';
        ctx.lineWidth = 4;
        ctx.strokeRect(32, 26, w - 64, h - 52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CSO-04 WEIR', w * 0.5, h * 0.62, w - 84);
    }, { width: 384, height: 128, roughness: 0.45, metalness: 0.12, transparent: false });

    const matGaugeDecal = makeCanvasDecal('mat_decal_pressure_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#F7F3E8';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B313A';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, -Math.PI * 0.25, Math.PI * 0.25);
        ctx.stroke();
        ctx.strokeStyle = '#1F262E';
        ctx.lineWidth = 5;
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.64, cy + Math.sin(ang) * rad * 0.64);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.84, cy + Math.sin(ang) * rad * 0.84);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.56, cy - rad * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#2B313A';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.52, rad * 0.9);
    }, { width: 256, height: 256, roughness: 0.25, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.municipal_concrete;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_weir_concrete) matByName.mat_weir_concrete.color.set(p.concrete);
        if (matByName.mat_weir_trim) matByName.mat_weir_trim.color.set(p.trim);
        if (matByName.mat_weir_iron) matByName.mat_weir_iron.color.set(p.iron);
        if (matByName.mat_weir_hazard) matByName.mat_weir_hazard.color.set(p.hazard);
        if (matByName.mat_weir_foam) matByName.mat_weir_foam.color.set(p.waterFoam);
        if (matByName.mat_weir_beacon) {
            matByName.mat_weir_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_weir_beacon, bHex, 0.35);
            setNightEmissive(matByName.mat_weir_beacon, bHex, 1.55);
        }
    });

    // 1. Channel Floor Slab & Downstream Stilling Basin (Exact 2.000m Mating Width)
    const bedSlab = markNamedPart(makeMesh(
        'channel_bed_slab',
        makeRoundedBox(L.wallW, L.bedH, L.channelD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    bedSlab.position.set(0, L.bedH * 0.5, 0);
    animGroup.add(bedSlab);

    for (const [tag, zPos] of [['upstream', -L.channelD * 0.5 + 0.06], ['downstream', L.channelD * 0.5 - 0.06]]) {
        const curb = makeMesh(
            `channel_curb_${tag}`,
            makeRoundedBox(L.channelW - 0.02, 0.05, 0.11, 0.010, 1, 2.5),
            matTrim
        );
        curb.position.set(0, L.bedH + 0.02, zPos);
        animGroup.add(curb);
    }

    const baffleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.08, 0], [0.08, 0], [0.055, 0.14], [-0.055, 0.14]],
        0.13, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    for (let i = -1; i <= 1; i++) {
        const baffle = makeMesh(`stilling_baffle_${i + 2}`, baffleGeo, matTrim);
        baffle.position.set(i * 0.32, L.bedH - 0.01, 0.44);
        animGroup.add(baffle);
    }
    baffleGeo.dispose();

    // 2. Left & Right Masonry Abutment Piers (Mating Flush at x = +-1.000m)
    const pierH = L.wallH - L.bedH;
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.pierD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.28, 0], [0.08, pierH * 0.72], [0, pierH * 0.72]],
        0.22, 0.012, { axis: 'x', cornerRadius: 0.012 }
    ));
    let frontPierR = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`abutment_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(px, L.bedH + pierH * 0.5, 0);
        animGroup.add(pier);
        if (sgn < 0) frontPierR = pier;

        const dado = makeMesh(
            `pier_dado_${tag}`,
            makeRoundedBox(L.pierW - 0.024, 0.38, L.pierD + 0.05, 0.012, 1, 2.5),
            matTrim
        );
        dado.position.set(px - sgn * 0.012, L.bedH + 0.19, 0);
        animGroup.add(dado);

        const coping = makeMesh(
            `pier_coping_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.024, 0.12, L.pierD + 0.07, 0.014, 1, 2.5)),
            matTrim
        );
        coping.position.set(px - sgn * 0.012, L.wallH - 0.05, 0);
        animGroup.add(coping);

        const buttress = makeMesh(`pier_buttress_${tag}`, buttressGeo, matTrim);
        buttress.position.set(px - sgn * 0.04, L.bedH - 0.01, L.pierD * 0.5 - 0.02);
        animGroup.add(buttress);

        const niche = makeMesh(
            `pier_recess_${tag}`,
            makeRecessedPanel(0.24, 0.42, 0.08, 0.036, 0.05, 0.008, { upAxis: '-z' }),
            matTrim
        );
        niche.position.set(px - sgn * 0.03, L.bedH + pierH * 0.56, -L.pierD * 0.5 - 0.02);
        animGroup.add(niche);
    }
    pierGeo.dispose();
    buttressGeo.dispose();

    const ashlarCoords = [
        [-0.82, 0.86, L.pierD * 0.5 + 0.008], [0.80, 1.18, L.pierD * 0.5 + 0.008],
        [-0.78, 1.24, -L.pierD * 0.5 - 0.008], [0.82, 0.72, -L.pierD * 0.5 - 0.008]
    ];
    const ashlarGeo = makeRoundedBox(0.20, 0.12, 0.022, 0.007, 1, 2.4);
    for (let i = 0; i < ashlarCoords.length; i++) {
        const block = makeMesh(`pier_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ashlarCoords[i][0], ashlarCoords[i][1], ashlarCoords[i][2]);
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // 3. Ogee Weir Shoulders & Open Central Sluice Throat
    const shoulderW = (L.channelW - L.throatW) * 0.5;
    const ogeeProfile = [
        [-0.22, 0], [0.24, 0], [0.20, 0.18], [0.10, 0.36],
        [0.04, L.weirCrestY - L.bedH], [-0.14, L.weirCrestY - L.bedH], [-0.22, 0.42]
    ];
    const shoulderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ogeeProfile, shoulderW + 0.02, 0.012, { axis: 'x', cornerRadius: 0.016 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.throatW * 0.5 + shoulderW * 0.5);
        const shoulder = markNamedPart(makeMesh(`weir_shoulder_${tag}`, shoulderGeo, matConcrete));
        shoulder.position.set(sx, L.bedH - 0.01, -0.02);
        animGroup.add(shoulder);

        const crestCap = makeMesh(
            `weir_crest_plate_${tag}`,
            makeRoundedBox(shoulderW - 0.01, 0.036, 0.22, 0.008, 1, 2.5),
            matIron
        );
        crestCap.position.set(sx, L.weirCrestY + 0.008, -0.06);
        animGroup.add(crestCap);
    }
    shoulderGeo.dispose();

    const sillPlate = makeMesh(
        'sluice_sill_plate',
        makeRoundedBox(L.throatW + 0.06, 0.05, 0.34, 0.008, 1, 2.4),
        matTrim
    );
    sillPlate.position.set(0, L.bedH + 0.02, -0.02);
    animGroup.add(sillPlate);

    // 4. Steel Sluice Guide Frame, Crosshead Beam & Catwalk Deck
    const guideH = L.wallH - L.bedH + 0.04;
    const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, guideH, 0.14, 0.010, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const guide = markNamedPart(makeMesh(`sluice_guide_${tag}`, guideGeo, matIron));
        guide.position.set(sgn * (L.throatW * 0.5 + 0.028), L.bedH + guideH * 0.5 - 0.01, -0.02);
        animGroup.add(guide);
    }
    guideGeo.dispose();

    const crosshead = markNamedPart(makeMesh(
        'sluice_crosshead_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.16, 0.26, 0.014, 1, 2.6)),
        matIron
    ));
    crosshead.position.set(0, L.wallH - 0.08, -0.02);
    animGroup.add(crosshead);

    const catwalkDeck = markNamedPart(makeMesh(
        'catwalk_deck',
        makeRoundedBox(1.92, 0.056, 0.56, 0.010, 1, 2.5),
        matIron
    ));
    catwalkDeck.position.set(0, L.catwalkY, 0.08);
    animGroup.add(catwalkDeck);

    const slatGeo = makeRoundedBox(1.82, 0.018, 0.06, 0.004, 1, 2.4);
    for (let i = 0; i < 5; i++) {
        const slat = makeMesh(`catwalk_slat_${i + 1}`, slatGeo, matTrim);
        slat.position.set(0, L.catwalkY + 0.032, -0.10 + i * 0.09);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const gearbox = markNamedPart(makeMesh(
        'actuator_gearbox',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.26, 0.24, 0.018, 2, 2.5)),
        matIron
    ));
    gearbox.position.set(0, L.catwalkY + 0.14, -0.02);
    animGroup.add(gearbox);

    const collarGeo = makeLatheProfile(
        [[0, 0], [0.068, 0], [0.068, 0.04], [0.048, 0.07], [0.048, 0.12], [0, 0.12]],
        14
    );
    const actuatorCollar = makeMesh('actuator_brass_collar', collarGeo, matBrass);
    actuatorCollar.position.set(0, L.catwalkY + 0.25, -0.02);
    animGroup.add(actuatorCollar);
    collarGeo.dispose();

    // 5. Articulated Sliding Sluice Gate (prismatic_slide)
    const sluicePivot = markNamedPart(mountPivotAtLocal('sluice_gate_pivot', animGroup, [0, L.sillY, -0.02], {
        role: 'sluice_slide', kind: 'prismatic_slide', axes: ['y'],
        slideAxis: [0, 1, 0], limitsMeters: { y: [0, L.sluiceSlideMax] }, defaultOpenRatio: openAmount
    }));
    const sluiceOff = makeOffsetGroup(sluicePivot, 'sluice_slide_offset', { pos: [0, openAmount * L.sluiceSlideMax, 0] });

    const sluicePlate = markNamedPart(makeMesh(
        'sluice_gate_plate',
        makeRoundedBox(L.throatW - 0.02, L.sluiceH, 0.064, 0.010, 2, 2.5),
        matIron
    ));
    sluicePlate.position.set(0, L.sluiceH * 0.5, 0);
    sluiceOff.add(sluicePlate);

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.throatW - 0.06, 0.052, 0.092, 0.008, 1, 2.6));
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`sluice_rib_${i + 1}`, ribGeo, matIron);
        rib.position.set(0, 0.14 + i * 0.18, 0);
        sluiceOff.add(rib);
    }
    ribGeo.dispose();

    const sealBar = makeMesh('sluice_brass_seal', makeRoundedBox(L.throatW - 0.03, 0.036, 0.078, 0.006, 1, 2.5), matBrass);
    sealBar.position.set(0, 0.018, 0);
    sluiceOff.add(sealBar);

    const stemLen = L.wallH - L.sillY - L.sluiceH + 0.42;
    const stemGeo = new THREE.CylinderGeometry(0.022, 0.022, stemLen, 10);
    const screwStem = markNamedPart(makeMesh('sluice_screw_stem', stemGeo, matBrass));
    screwStem.position.set(0, L.sluiceH + stemLen * 0.5 - 0.04, 0);
    sluiceOff.add(screwStem);
    stemGeo.dispose();

    // 6. Articulated Top Handwheel (rigid_pivot)
    const wheelPivot = markNamedPart(mountPivotAtLocal('handwheel_pivot', animGroup, [0, L.catwalkY + 0.36, -0.02], {
        role: 'valve_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const wheelOff = makeOffsetGroup(wheelPivot, 'handwheel_spin_offset', { rot: [0, openAmount * Math.PI * 2.5, 0] });

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.024, 8, 20);
    wheelRimGeo.rotateX(Math.PI * 0.5);
    const wheelRim = markNamedPart(makeMesh('handwheel_rim', wheelRimGeo, matHazard));
    wheelOff.add(wheelRim);
    wheelRimGeo.dispose();

    const wheelHub = makeMesh('handwheel_hub', new THREE.CylinderGeometry(0.046, 0.052, 0.054, 12), matBrass);
    wheelOff.add(wheelHub);

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        makeStrutBetween(
            `handwheel_spoke_${i + 1}`,
            [0, 0, 0],
            [Math.cos(ang) * L.rWheel, 0, Math.sin(ang) * L.rWheel],
            0.014, matIron, { embed: 0.015, radialSeg: 8, parent: wheelOff }
        );
    }

    // 7. Hinged Overflow Crest Flap Gate (Left Shoulder)
    const flapPivot = markNamedPart(mountPivotAtLocal('overflow_flap_pivot', animGroup, [L.throatW * 0.5 + shoulderW * 0.5, L.weirCrestY + 0.02, 0.05], {
        role: 'flap_valve', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-70, 0] }, defaultOpenRatio: openAmount
    }));
    const flapOff = makeOffsetGroup(flapPivot, 'overflow_flap_offset', { rot: [-openAmount * 0.85, 0, 0] });

    const flapPlate = markNamedPart(makeMesh(
        'overflow_flap_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(shoulderW - 0.03, 0.22, 0.036, 0.008, 1, 2.5)),
        matHazard
    ));
    flapPlate.position.set(0, -0.10, 0.02);
    flapOff.add(flapPlate);

    const hingeBar = makeMesh('overflow_flap_hinge', new THREE.CylinderGeometry(0.018, 0.018, shoulderW - 0.01, 10), matBrass);
    hingeBar.rotation.z = Math.PI * 0.5;
    flapOff.add(hingeBar);

    // 8. Scrolling Caustics Water Surfaces (Upstream Pool, Spillway Cascade, Downstream Basin)
    const waterUp = markNamedPart(makeMesh(
        'water_upstream_pool',
        makeRoundedBox(L.channelW - 0.01, 0.04, 0.54, 0.008, 1, 2.2),
        matWater, false
    ));
    waterUp.position.set(0, 0.66, -0.43);
    animGroup.add(waterUp);

    const cascadeGeo = makeBeveledExtrude(
        [[-0.10, 0.42], [0.06, 0.42], [0.34, 0.04], [0.22, 0.0], [-0.04, 0.34]],
        L.channelW - 0.04, 0.006, { axis: 'x', cornerRadius: 0.008 }
    );
    const waterCascade = markNamedPart(makeMesh('water_spillway_cascade', cascadeGeo, matWater, false));
    waterCascade.position.set(0, 0.26, -0.02);
    animGroup.add(waterCascade);
    cascadeGeo.dispose();

    const waterDown = markNamedPart(makeMesh(
        'water_downstream_basin',
        makeRoundedBox(L.channelW - 0.01, 0.04, 0.52, 0.008, 1, 2.2),
        matWater, false
    ));
    waterDown.position.set(0, 0.27, 0.44);
    animGroup.add(waterDown);

    const foamBar = makeMesh(
        'water_plunge_foam',
        makeRoundedBox(L.channelW - 0.06, 0.044, 0.10, 0.018, 2, 2.4),
        matFoam, false
    );
    foamBar.position.set(0, 0.285, 0.24);
    animGroup.add(foamBar);

    // 9. Structure Knob 1: Upstream Trash Screen, Safety Handrail & Warning Beacon
    if (hasTrashScreen) {
        const barCount = 6;
        for (let i = 0; i < barCount; i++) {
            const bx = -0.44 + (i / (barCount - 1)) * 0.88;
            makeStrutBetween(
                `trash_screen_bar_${i + 1}`,
                [bx, L.bedH + 0.01, -0.62],
                [bx, L.weirCrestY + 0.14, -0.34],
                0.014, matIron, { embed: 0.015, radialSeg: 8, parent: animGroup }
            );
        }
        makeStrutBetween('trash_screen_cross_bot', [-0.54, L.bedH + 0.16, -0.56], [0.54, L.bedH + 0.16, -0.56], 0.018, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup });
        makeStrutBetween('trash_screen_cross_top', [-0.54, L.weirCrestY + 0.06, -0.38], [0.54, L.weirCrestY + 0.06, -0.38], 0.018, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup });

        const postXs = [-0.90, -0.32, 0.32, 0.90];
        const railH = 0.46;
        for (let i = 0; i < postXs.length; i++) {
            makeStrutBetween(
                `catwalk_post_${i + 1}`,
                [postXs[i], L.catwalkY + 0.01, 0.31],
                [postXs[i], L.catwalkY + railH, 0.31],
                0.018, matHazard, { embed: 0.015, radialSeg: 8, parent: animGroup }
            );
        }
        makeStrutBetween('catwalk_rail_top', [-0.92, L.catwalkY + railH, 0.31], [0.92, L.catwalkY + railH, 0.31], 0.018, matHazard, { embed: 0.01, radialSeg: 8, parent: animGroup });
        makeStrutBetween('catwalk_rail_mid', [-0.92, L.catwalkY + railH * 0.52, 0.31], [0.92, L.catwalkY + railH * 0.52, 0.31], 0.014, matIron, { embed: 0.01, radialSeg: 8, parent: animGroup });

        makeStrutBetween('beacon_mast', [-0.80, L.wallH - 0.02, -0.26], [-0.80, L.wallH + 0.44, -0.26], 0.022, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup });
        const beaconBase = makeMesh('beacon_base', new THREE.CylinderGeometry(0.062, 0.072, 0.05, 12), matIron);
        beaconBase.position.set(-0.80, L.wallH + 0.45, -0.26);
        animGroup.add(beaconBase);

        const beaconLens = markNamedPart(makeMesh('beacon_lens', new THREE.SphereGeometry(L.rBeacon, 12, 10), matBeacon, false));
        beaconLens.position.set(-0.80, L.wallH + 0.52, -0.26);
        animGroup.add(beaconLens);
    }

    // 10. Structure Knob 2: Asymmetric Side Bypass Relief Pipe & Pressure Gauge
    let gaugeBody = null;
    if (hasSideBypassPipe) {
        const pipePts = [
            [0.74, L.bedH + 0.72, -0.34],
            [0.74, L.bedH + 0.72, -0.52],
            [0.74, L.bedH + 0.96, -0.56],
            [0.74, L.bedH + 0.96, 0.48],
            [0.74, L.bedH + 0.56, 0.54]
        ];
        const bypassPipe = markNamedPart(makeMesh(
            'bypass_relief_pipe',
            makeTaperedTube(pipePts, L.rPipe, 20, 12, { capEnds: true }),
            matIron
        ));
        animGroup.add(bypassPipe);

        const flangeGeo = new THREE.CylinderGeometry(L.rPipe + 0.036, L.rPipe + 0.036, 0.042, 12);
        for (const [idx, zf] of [[1, -0.44], [2, 0.44]]) {
            const flange = makeMesh(`bypass_flange_${idx}`, flangeGeo, matBrass);
            flange.rotation.x = Math.PI * 0.5;
            flange.position.set(0.74, L.bedH + 0.96, zf);
            animGroup.add(flange);
        }
        flangeGeo.dispose();

        const gaugeStem = makeMesh('bypass_gauge_stem', new THREE.CylinderGeometry(0.018, 0.018, 0.09, 8), matBrass);
        gaugeStem.position.set(0.74, L.bedH + 1.07, 0.46);
        animGroup.add(gaugeStem);

        const gaugeGeo = new THREE.CylinderGeometry(L.rGauge, L.rGauge, 0.046, 16);
        gaugeGeo.rotateX(Math.PI * 0.5);
        gaugeBody = markNamedPart(makeMesh('bypass_pressure_gauge', gaugeGeo, matBrass));
        gaugeBody.position.set(0.74, L.bedH + 1.15, 0.46);
        animGroup.add(gaugeBody);
        gaugeGeo.dispose();
    }

    // 11. Surface Decals (Water Depth Staff, CSO Warning Plate, Circular Gauge Dial)
    if (frontPierR) {
        mountSurfaceDecal('decal_depth_staff', frontPierR, matDepthDecal, [0.16, 0.56], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0.06, -0.06]
        });
    }
    mountSurfaceDecal('decal_cso_plate', crosshead, matHazardDecal, [0.46, 0.13], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0]
    });
    if (gaugeBody) {
        mountSurfaceDecal('decal_pressure_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    // 12. Standard Modular & Mechanism Sockets + Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0.56, L.catwalkY + 0.04, 0.08], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.bedH + 0.12, 0.44], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    if (hasSideBypassPipe) {
        addSocket('bypass_outlet', animGroup, [0.74, L.bedH + 0.54, 0.54], [Math.PI * 0.5, 0, 0], { accepts: ['pipe_port', 'vfx_status'] });
    }

    addAutoCollider(bedSlab, { name: 'col_channel_bed', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(crosshead, { name: 'col_weir_bridge', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(sluicePlate, { name: 'col_sluice_gate', type: 'box', parentNode: sluiceOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}